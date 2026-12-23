import { NextRequest, NextResponse } from "next/server";

export const maxDuration = 30;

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

const WANDBOX_COMPILERS: Record<
  SupportedLanguage,
  { compilers: string[]; options?: string }
> = {
  java: { compilers: ["openjdk-jdk-21+35", "openjdk-jdk-22+36"] },
  python: { compilers: ["cpython-3.14.10", "cpython-3.15.2", "cpython-3.13.18"] },
  cpp: { compilers: ["gcc-13.2.0", "gcc-head"], options: "c++20" },
  c: { compilers: ["gcc-13.2.0-c", "gcc-head-c"] },
};

const PISTON_RUNTIMES: Record<
  SupportedLanguage,
  { language: string; version: string; fileName: string }
> = {
  java: { language: "java", version: "15.0.2", fileName: "Main.java" },
  python: { language: "python", version: "3.10.0", fileName: "main.py" },
  cpp: { language: "c++", version: "10.2.0", fileName: "main.cpp" },
  c: { language: "c", version: "10.2.0", fileName: "main.c" },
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
 * Wandbox compiles Java as `prog.java`, so any top-level `public class <Name>`
 * other than `public class prog` fails with "class X is public, should be declared
 * in a file named X.java". Replacing `public class ` with `class ` preserves exact
 * line numbers and lets the JVM execute whichever class defines `main`.
 */
function prepareJavaForWandbox(code: string): string {
  return code.replace(/\bpublic\s+(?=(?:final\s+|abstract\s+)?class\b)/g, "");
}

async function runViaWandbox(
  lang: SupportedLanguage,
  code: string,
  stdin: string,
  startTime: number
): Promise<CompileResult | null> {
  const cfg = WANDBOX_COMPILERS[lang];
  const preparedCode = lang === "java" ? prepareJavaForWandbox(code) : code;

  for (const compiler of cfg.compilers) {
    try {
      const payload: Record<string, string> = {
        compiler,
        code: preparedCode,
        stdin,
      };
      if (cfg.options) {
        payload.options = cfg.options;
      }

      const res = await fetch("https://wandbox.org/api/compile.json", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15000),
      });

      if (!res.ok) continue;

      const data = await res.json();
      const durationMs = Date.now() - startTime;
      const compilerErr = String(data.compiler_error || data.compiler_message || "").trim();
      const programErr = String(data.program_error || "").trim();
      const stdout = String(data.program_output || "");
      const exitCode = Number(data.status ?? 0);

      // Detect catatonit container failure and fall through to next compiler
      if (programErr.includes("catatonit:") || programErr.includes("failed to exec pid1")) {
        continue;
      }

      if (compilerErr && !stdout && exitCode !== 0) {
        return {
          status: "compile_error",
          compilerError: compilerErr,
          exitCode: exitCode || 1,
          durationMs,
          engine: `Wandbox (${compiler})`,
        };
      }

      if (exitCode !== 0) {
        const errText = programErr || compilerErr || "Runtime execution failed.";
        const isPySyntax =
          lang === "python" &&
          (errText.includes("SyntaxError") ||
            errText.includes("IndentationError") ||
            errText.includes("TabError"));
        return {
          status: isPySyntax ? "compile_error" : "runtime_error",
          stdout,
          stderr: programErr,
          compilerError: errText,
          exitCode,
          durationMs,
          engine: `Wandbox (${compiler})`,
        };
      }

      return {
        status: "success",
        stdout: stdout || "(Program compiled and executed with no console output)",
        stderr: programErr,
        exitCode: 0,
        durationMs,
        engine: `Wandbox (${compiler})`,
      };
    } catch {
      // Try next compiler in chain
    }
  }

  return null;
}

async function runViaPiston(
  lang: SupportedLanguage,
  code: string,
  stdin: string,
  startTime: number
): Promise<CompileResult | null> {
  const cfg = PISTON_RUNTIMES[lang];
  const preparedCode = lang === "java" ? prepareJavaForWandbox(code) : code;

  try {
    const res = await fetch("https://emkc.org/api/v2/piston/execute", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        language: cfg.language,
        version: cfg.version,
        files: [{ name: cfg.fileName, content: preparedCode }],
        stdin,
      }),
      signal: AbortSignal.timeout(15000),
    });

    if (!res.ok) return null;

    const data = await res.json();
    const durationMs = Date.now() - startTime;

    if (data.compile && data.compile.code !== 0) {
      return {
        status: "compile_error",
        compilerError: String(data.compile.stderr || data.compile.output || "Compilation failed.").trim(),
        exitCode: Number(data.compile.code) || 1,
        durationMs,
        engine: `Piston (${cfg.language} ${cfg.version})`,
      };
    }

    const run = data.run || {};
    const exitCode = Number(run.code ?? 0);
    const stdout = String(run.stdout || "");
    const stderr = String(run.stderr || "");

    if (exitCode !== 0) {
      const isPySyntax =
        lang === "python" &&
        (stderr.includes("SyntaxError") ||
          stderr.includes("IndentationError") ||
          stderr.includes("TabError"));
      return {
        status: isPySyntax ? "compile_error" : "runtime_error",
        stdout,
        stderr,
        compilerError: (stderr || run.output || "Runtime execution failed.").trim(),
        exitCode,
        durationMs,
        engine: `Piston (${cfg.language} ${cfg.version})`,
      };
    }

    return {
      status: "success",
      stdout: stdout || "(Program compiled and executed with no console output)",
      stderr,
      exitCode: 0,
      durationMs,
      engine: `Piston (${cfg.language} ${cfg.version})`,
    };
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

    const wandboxResult = await runViaWandbox(lang, code, stdinStr, startTime);
    if (wandboxResult) {
      return NextResponse.json(wandboxResult);
    }

    const pistonResult = await runViaPiston(lang, code, stdinStr, startTime);
    if (pistonResult) {
      return NextResponse.json(pistonResult);
    }

    return NextResponse.json(
      {
        status: "runtime_error",
        compilerError:
          "Cloud compiler services (Wandbox & Piston) are temporarily unreachable. Please retry in a few seconds.",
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
