import { NextRequest, NextResponse } from "next/server";
import { spawn } from "node:child_process";

export const maxDuration = 20;

type SupportedLanguage = "java" | "python" | "cpp" | "c";

interface CompileResult {
  status: "success" | "compile_error" | "runtime_error";
  stdout?: string;
  stderr?: string;
  compilerError?: string;
  exitCode: number;
  durationMs: number;
  engine: string;
}

const CACHE_TTL_MS = 5 * 60 * 1000;
const MAX_CACHE_SIZE = 100;
const compileCache = new Map<string, { result: CompileResult; expiresAt: number }>();

function getCachedResult(key: string): CompileResult | null {
  const entry = compileCache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    compileCache.delete(key);
    return null;
  }
  return entry.result;
}

function setCachedResult(key: string, result: CompileResult): void {
  if (compileCache.size >= MAX_CACHE_SIZE) {
    const oldestKey = compileCache.keys().next().value;
    if (oldestKey) compileCache.delete(oldestKey);
  }
  compileCache.set(key, { result, expiresAt: Date.now() + CACHE_TTL_MS });
}

const GODBOLT_COMPILERS: Record<
  SupportedLanguage,
  { id: string; lang: string; label: string }
> = {
  java: { id: "java2100", lang: "java", label: "OpenJDK 21" },
  python: { id: "python312", lang: "python", label: "Python 3.12" },
  cpp: { id: "g142", lang: "c++", label: "GCC 14.2 C++" },
  c: { id: "cg142", lang: "c", label: "GCC 14.2 C" },
};

const CODAPI_SANDBOXES: Record<SupportedLanguage, { sandbox: string; label: string }> = {
  java: { sandbox: "java", label: "Codapi Java" },
  python: { sandbox: "python", label: "Codapi Python" },
  cpp: { sandbox: "cpp", label: "Codapi C++" },
  c: { sandbox: "gcc", label: "Codapi GCC" },
};

const WANDBOX_COMPILERS: Record<
  SupportedLanguage,
  { compilers: string[]; options?: string }
> = {
  java: { compilers: ["openjdk-jdk-21+35", "openjdk-jdk-22+36"] },
  python: { compilers: ["cpython-3.14.10", "cpython-3.13.18"] },
  cpp: { compilers: ["gcc-13.2.0", "gcc-head"], options: "c++20" },
  c: { compilers: ["gcc-13.2.0-c", "gcc-head-c"] },
};

function normalizeLanguage(raw: string): SupportedLanguage | null {
  const l = raw.trim().toLowerCase();
  if (l === "java") return "java";
  if (l === "python" || l === "py") return "python";
  if (l === "cpp" || l === "c++" || l === "cxx") return "cpp";
  if (l === "c") return "c";
  return null;
}

/**
 * Godbolt and Wandbox compile Java as `example.java` / `prog.java`, so any
 * top-level `public class <Name>` fails unless `public ` is stripped.
 */
function prepareJavaSource(code: string): string {
  return code.replace(/\bpublic\s+(?=(?:final\s+|abstract\s+)?class\b)/g, "");
}

function isPythonSyntaxError(errText: string): boolean {
  return (
    errText.includes("SyntaxError") ||
    errText.includes("IndentationError") ||
    errText.includes("TabError")
  );
}

/**
 * Fast local Python execution (~40-70ms) when `python` is installed on the host.
 * Falls back cleanly to cloud engines if `python` is unavailable.
 */
async function runLocalPython(
  code: string,
  stdin: string,
  startTime: number
): Promise<CompileResult | null> {
  return new Promise((resolve) => {
    let settled = false;
    const finish = (val: CompileResult | null) => {
      if (!settled) {
        settled = true;
        resolve(val);
      }
    };

    try {
      const child = spawn("python", ["-c", code], {
        stdio: ["pipe", "pipe", "pipe"],
      });

      let stdout = "";
      let stderr = "";
      const timer = setTimeout(() => {
        child.kill("SIGKILL");
        finish({
          status: "runtime_error",
          stdout,
          stderr: stderr || "Execution timed out (4s limit).",
          compilerError: stderr || "Execution timed out (4s limit).",
          exitCode: 124,
          durationMs: Date.now() - startTime,
          engine: "Local Python 3",
        });
      }, 4000);

      child.stdout.on("data", (chunk: Buffer) => {
        stdout += chunk.toString();
      });
      child.stderr.on("data", (chunk: Buffer) => {
        stderr += chunk.toString();
      });

      child.on("error", () => {
        clearTimeout(timer);
        finish(null);
      });

      child.on("close", (exitCode) => {
        clearTimeout(timer);
        const codeNum = Number(exitCode ?? 0);
        const durationMs = Date.now() - startTime;
        const trimmedErr = stderr.trim();

        if (codeNum !== 0) {
          finish({
            status: isPythonSyntaxError(trimmedErr) ? "compile_error" : "runtime_error",
            stdout,
            stderr: trimmedErr,
            compilerError: trimmedErr || "Runtime execution failed.",
            exitCode: codeNum,
            durationMs,
            engine: "Local Python 3",
          });
          return;
        }

        finish({
          status: "success",
          stdout: stdout || "(Program compiled and executed with no console output)",
          stderr: trimmedErr,
          exitCode: 0,
          durationMs,
          engine: "Local Python 3",
        });
      });

      if (stdin) {
        child.stdin.write(stdin);
      }
      child.stdin.end();
    } catch {
      finish(null);
    }
  });
}

async function runViaGodbolt(
  lang: SupportedLanguage,
  code: string,
  stdin: string,
  startTime: number
): Promise<CompileResult> {
  const cfg = GODBOLT_COMPILERS[lang];
  const source = lang === "java" ? prepareJavaSource(code) : code;

  const res = await fetch(`https://godbolt.org/api/compiler/${cfg.id}/compile`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      source,
      options: {
        executeParameters: { args: "", stdin },
        compilerOptions: { executorRequest: true },
      },
      lang: cfg.lang,
    }),
    signal: AbortSignal.timeout(7000),
  });

  if (!res.ok) {
    throw new Error(`Godbolt HTTP ${res.status}`);
  }

  const data = await res.json();
  const durationMs = Date.now() - startTime;
  const joinLines = (arr: Array<{ text?: string }> | undefined): string =>
    Array.isArray(arr) ? arr.map((item) => item.text ?? "").join("\n") : "";

  const stdout = joinLines(data.stdout);
  const stderr = joinLines(data.stderr).trim();
  const buildErr = joinLines(data.buildResult?.stderr).trim();
  const exitCode = Number(data.code ?? 0);
  const didExecute = Boolean(data.didExecute);

  if (!didExecute && (exitCode !== 0 || buildErr || stderr)) {
    return {
      status: "compile_error",
      compilerError: buildErr || stderr || "Compilation failed.",
      exitCode: exitCode || 1,
      durationMs,
      engine: `Godbolt (${cfg.label})`,
    };
  }

  if (exitCode !== 0) {
    const errText = stderr || buildErr || "Runtime execution failed.";
    return {
      status: lang === "python" && isPythonSyntaxError(errText) ? "compile_error" : "runtime_error",
      stdout,
      stderr: errText,
      compilerError: errText,
      exitCode,
      durationMs,
      engine: `Godbolt (${cfg.label})`,
    };
  }

  return {
    status: "success",
    stdout: stdout || "(Program compiled and executed with no console output)",
    stderr,
    exitCode: 0,
    durationMs,
    engine: `Godbolt (${cfg.label})`,
  };
}

async function runViaCodapi(
  lang: SupportedLanguage,
  code: string,
  startTime: number
): Promise<CompileResult> {
  const cfg = CODAPI_SANDBOXES[lang];
  const res = await fetch("https://api.codapi.org/v1/exec", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      sandbox: cfg.sandbox,
      command: "run",
      files: { "": code },
    }),
    signal: AbortSignal.timeout(7000),
  });

  if (!res.ok) {
    throw new Error(`Codapi HTTP ${res.status}`);
  }

  const data = await res.json();
  const durationMs = Date.now() - startTime;
  const stdout = String(data.stdout || "");
  const stderr = String(data.stderr || "").trim();

  if (!data.ok) {
    const isCompileErr =
      lang !== "python"
        ? stderr.includes("error:") || stderr.includes("Error:")
        : isPythonSyntaxError(stderr);
    return {
      status: isCompileErr ? "compile_error" : "runtime_error",
      stdout,
      stderr,
      compilerError: stderr || "Execution failed.",
      exitCode: 1,
      durationMs,
      engine: cfg.label,
    };
  }

  return {
    status: "success",
    stdout: stdout || "(Program compiled and executed with no console output)",
    stderr,
    exitCode: 0,
    durationMs,
    engine: cfg.label,
  };
}

async function runViaWandbox(
  lang: SupportedLanguage,
  code: string,
  stdin: string,
  startTime: number
): Promise<CompileResult | null> {
  const cfg = WANDBOX_COMPILERS[lang];
  const preparedCode = lang === "java" ? prepareJavaSource(code) : code;

  try {
    return await Promise.any(
      cfg.compilers.map(async (compiler) => {
        const payload: Record<string, string> = {
          compiler,
          code: preparedCode,
          stdin,
        };
        if (cfg.options) payload.options = cfg.options;

        const res = await fetch("https://wandbox.org/api/compile.json", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
          signal: AbortSignal.timeout(5000),
        });

        if (!res.ok) throw new Error(`Wandbox HTTP ${res.status}`);

        const data = await res.json();
        const durationMs = Date.now() - startTime;
        const compilerErr = String(data.compiler_error || data.compiler_message || "").trim();
        const programErr = String(data.program_error || "").trim();
        const stdout = String(data.program_output || "");
        const exitCode = Number(data.status ?? 0);

        if (programErr.includes("catatonit:") || programErr.includes("failed to exec pid1")) {
          throw new Error("Wandbox container exec failure");
        }

        if (compilerErr && !stdout && exitCode !== 0) {
          return {
            status: "compile_error" as const,
            compilerError: compilerErr,
            exitCode: exitCode || 1,
            durationMs,
            engine: `Wandbox (${compiler})`,
          };
        }

        if (exitCode !== 0) {
          const errText = programErr || compilerErr || "Runtime execution failed.";
          return {
            status:
              lang === "python" && isPythonSyntaxError(errText)
                ? ("compile_error" as const)
                : ("runtime_error" as const),
            stdout,
            stderr: programErr,
            compilerError: errText,
            exitCode,
            durationMs,
            engine: `Wandbox (${compiler})`,
          };
        }

        return {
          status: "success" as const,
          stdout: stdout || "(Program compiled and executed with no console output)",
          stderr: programErr,
          exitCode: 0,
          durationMs,
          engine: `Wandbox (${compiler})`,
        };
      })
    );
  } catch {
    return null;
  }
}

export async function POST(req: NextRequest) {
  const startTime = Date.now();
  try {
    const body = await req.json();
    const { code, language = "java", stdin = "" } = body;

    if (!code || typeof code !== "string" || !code.trim()) {
      return NextResponse.json(
        {
          status: "compile_error",
          compilerError: "Error: No code submitted for compilation.",
          exitCode: 1,
          durationMs: 0,
          engine: "none",
        },
        { status: 400 }
      );
    }

    const lang = normalizeLanguage(String(language));
    if (!lang) {
      return NextResponse.json(
        {
          status: "compile_error",
          compilerError: `Unsupported language: ${language}. Supported: java, python, cpp, c.`,
          exitCode: 1,
          durationMs: 0,
          engine: "none",
        },
        { status: 400 }
      );
    }

    const stdinStr = typeof stdin === "string" ? stdin : String(stdin ?? "");
    const cacheKey = `${lang}::${code}::${stdinStr}`;
    const cached = getCachedResult(cacheKey);
    if (cached) {
      return NextResponse.json({
        ...cached,
        durationMs: Math.max(1, Date.now() - startTime),
        engine: `${cached.engine} (Cached)`,
      });
    }

    // 1. Local Python fast-path (~40-70ms on localhost)
    if (lang === "python") {
      const localResult = await runLocalPython(code, stdinStr, startTime);
      if (localResult) {
        setCachedResult(cacheKey, localResult);
        return NextResponse.json(localResult);
      }
    }

    // 2. Race fastest cloud engines in parallel (Godbolt + Codapi when stdin is empty)
    try {
      const racers: Promise<CompileResult>[] = [
        runViaGodbolt(lang, code, stdinStr, startTime),
      ];
      if (!stdinStr.trim()) {
        racers.push(runViaCodapi(lang, code, startTime));
      }
      const fastResult = await Promise.any(racers);
      setCachedResult(cacheKey, fastResult);
      return NextResponse.json(fastResult);
    } catch {
      // Fall through to Wandbox fallback
    }

    // 3. Fast Wandbox fallback
    const wandboxResult = await runViaWandbox(lang, code, stdinStr, startTime);
    if (wandboxResult) {
      setCachedResult(cacheKey, wandboxResult);
      return NextResponse.json(wandboxResult);
    }

    return NextResponse.json(
      {
        status: "runtime_error",
        compilerError:
          "Compiler services are temporarily unreachable. Please retry in a few seconds.",
        exitCode: 1,
        durationMs: Date.now() - startTime,
        engine: "unavailable",
      },
      { status: 503 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      {
        status: "compile_error",
        compilerError: `Compiler Engine Exception: ${message}`,
        exitCode: 1,
        durationMs: Date.now() - startTime,
        engine: "error",
      },
      { status: 500 }
    );
  }
}
