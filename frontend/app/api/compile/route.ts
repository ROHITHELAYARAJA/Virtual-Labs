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
  // Refresh entry position for true LRU eviction behavior
  compileCache.delete(key);
  compileCache.set(key, entry);
  return entry.result;
}

function setCachedResult(key: string, result: CompileResult): void {
  if (compileCache.has(key)) {
    compileCache.delete(key);
  } else if (compileCache.size >= MAX_CACHE_SIZE) {
    const oldestKey = compileCache.keys().next().value;
    if (oldestKey) compileCache.delete(oldestKey);
  }
  compileCache.set(key, { result, expiresAt: Date.now() + CACHE_TTL_MS });
}

const MAX_OUTPUT_BYTES = 256 * 1024;
const RACER_TIMEOUT_MS = 9000;
const PAIZA_POLL_INTERVAL_MS = 300;
const WANDBOX_TIMEOUT_MS = 8000;

const GODBOLT_COMPILERS: Record<
  SupportedLanguage,
  { id: string; lang: string; label: string }
> = {
  java: { id: "java2100", lang: "java", label: "OpenJDK 21" },
  python: { id: "python312", lang: "python", label: "Python 3.12" },
  cpp: { id: "g142", lang: "c++", label: "GCC 14.2 C++" },
  c: { id: "cg142", lang: "c", label: "GCC 14.2 C" },
};

const PAIZA_LANGUAGES: Record<SupportedLanguage, { id: string; label: string }> = {
  java: { id: "java", label: "Paiza.io Java" },
  python: { id: "python3", label: "Paiza.io Python 3" },
  cpp: { id: "cpp", label: "Paiza.io C++" },
  c: { id: "c", label: "Paiza.io C" },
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

function stripAnsi(text: string): string {
  return text.replace(/\x1b\[[0-9;]*m/g, "");
}

function createLinkedSignal(
  parentSignal: AbortSignal | undefined,
  timeoutMs: number
): { signal: AbortSignal; cleanup: () => void } {
  const controller = new AbortController();
  const timer = setTimeout(() => {
    controller.abort(new Error(`Request timed out after ${timeoutMs}ms`));
  }, timeoutMs);

  const onParentAbort = () => {
    controller.abort(parentSignal?.reason ?? new Error("Aborted"));
  };

  if (parentSignal) {
    if (parentSignal.aborted) {
      onParentAbort();
    } else {
      parentSignal.addEventListener("abort", onParentAbort, { once: true });
    }
  }

  return {
    signal: controller.signal,
    cleanup: () => {
      clearTimeout(timer);
      if (parentSignal) {
        parentSignal.removeEventListener("abort", onParentAbort);
      }
    },
  };
}

function sleepWithSignal(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(signal.reason ?? new Error("Aborted"));
      return;
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      reject(signal?.reason ?? new Error("Aborted"));
    };
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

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
 * top-level `public class <AnyName>` fails unless `public ` is stripped.
 * Paiza.io and Codapi compile as `Main.java` and keep `Main.java` intact.
 */
function prepareJavaSource(
  code: string,
  target: "godbolt" | "wandbox" | "paiza" | "codapi"
): string {
  if (target === "paiza" || target === "codapi") {
    return code;
  }
  return code.replace(
    /\bpublic\s+(?=(?:final\s+|abstract\s+)?class\s+[A-Za-z_]\w*\b)/g,
    ""
  );
}

/**
 * Paiza.io and Codapi always compile and launch `Main.java` (`java Main`).
 * Skip them when Java source declares a different top-level public class or
 * omits `class Main` so they never win `Promise.any` with a bogus Main error.
 */
function canRunAsMainJavaFile(code: string): boolean {
  const cleaned = code
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\/\/[^\n]*/g, "")
    .replace(/"(?:\\.|[^"\\])*"/g, '""');
  const hasMainClass = /\bclass\s+Main\b/.test(cleaned);
  const hasOtherPublicClass =
    /\bpublic\s+(?:final\s+|abstract\s+)?class\s+(?!Main\b)[A-Za-z_]\w*\b/.test(cleaned);
  return hasMainClass && !hasOtherPublicClass;
}

function isPythonSyntaxError(errText: string): boolean {
  return (
    errText.includes("SyntaxError") ||
    errText.includes("IndentationError") ||
    errText.includes("TabError")
  );
}

function formatSuccessStdout(stdout: string): string {
  return stdout || "(Program compiled and executed with no console output)";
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
        env: { ...process.env, PYTHONIOENCODING: "utf-8" },
      });

      let stdout = "";
      let stderr = "";
      let outputExceeded = false;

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
        if (stdout.length < MAX_OUTPUT_BYTES) {
          stdout += chunk.toString("utf8");
        } else if (!outputExceeded) {
          outputExceeded = true;
          stderr += "\n[Output truncated: exceeded 256KB limit]";
          child.kill("SIGKILL");
        }
      });

      child.stderr.on("data", (chunk: Buffer) => {
        if (stderr.length < MAX_OUTPUT_BYTES) {
          stderr += chunk.toString("utf8");
        }
      });

      child.on("error", () => {
        clearTimeout(timer);
        finish(null);
      });

      child.on("close", (exitCode) => {
        clearTimeout(timer);
        const codeNum = Number(exitCode ?? 0);
        const durationMs = Date.now() - startTime;
        const trimmedErr = stripAnsi(stderr).trim();

        // Windows Store alias returns exit code 9009 when Python is not installed
        if (codeNum === 9009 || trimmedErr.includes("Python was not found")) {
          finish(null);
          return;
        }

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
          stdout: formatSuccessStdout(stdout),
          stderr: trimmedErr,
          exitCode: 0,
          durationMs,
          engine: "Local Python 3",
        });
      });

      child.stdin.on("error", () => {
        // Ignore EPIPE when the Python program exits without reading stdin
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

async function runViaPaiza(
  lang: SupportedLanguage,
  code: string,
  stdin: string,
  startTime: number,
  parentSignal?: AbortSignal
): Promise<CompileResult> {
  const cfg = PAIZA_LANGUAGES[lang];
  const source = lang === "java" ? prepareJavaSource(code, "paiza") : code;
  const deadline = Date.now() + RACER_TIMEOUT_MS;

  const createReq = createLinkedSignal(parentSignal, Math.min(5000, RACER_TIMEOUT_MS));
  let createData: { id?: string; status?: string; error?: string };
  try {
    const createRes = await fetch("https://api.paiza.io/runners/create.json", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        api_key: "guest",
        language: cfg.id,
        source_code: source,
        input: stdin,
      }),
      signal: createReq.signal,
    });

    if (!createRes.ok) {
      throw new Error(`Paiza.io create HTTP ${createRes.status}`);
    }
    createData = await createRes.json();
  } finally {
    createReq.cleanup();
  }

  if (createData.error || !createData.id) {
    throw new Error(createData.error || "Paiza.io did not return a session id");
  }

  const detailsUrl = `https://api.paiza.io/runners/get_details.json?api_key=guest&id=${encodeURIComponent(
    createData.id
  )}`;

  while (Date.now() < deadline) {
    if (parentSignal?.aborted) {
      throw parentSignal.reason ?? new Error("Aborted");
    }

    await sleepWithSignal(PAIZA_POLL_INTERVAL_MS, parentSignal);

    const remaining = deadline - Date.now();
    if (remaining <= 0) break;

    const pollReq = createLinkedSignal(parentSignal, Math.min(4000, remaining));
    let details: {
      status?: string;
      error?: string;
      build_stdout?: string | null;
      build_stderr?: string | null;
      build_exit_code?: string | number | null;
      build_result?: string | null;
      stdout?: string | null;
      stderr?: string | null;
      exit_code?: string | number | null;
      result?: string | null;
    };
    try {
      const pollRes = await fetch(detailsUrl, {
        method: "GET",
        headers: { Accept: "application/json" },
        signal: pollReq.signal,
      });

      if (!pollRes.ok) {
        throw new Error(`Paiza.io details HTTP ${pollRes.status}`);
      }
      details = await pollRes.json();
    } finally {
      pollReq.cleanup();
    }

    if (details.error) {
      throw new Error(`Paiza.io error: ${details.error}`);
    }

    if (details.status !== "completed") {
      continue;
    }

    const durationMs = Date.now() - startTime;
    const stdout = String(details.stdout ?? "");
    const stderr = stripAnsi(String(details.stderr ?? "")).trim();
    const buildStdout = stripAnsi(String(details.build_stdout ?? "")).trim();
    const buildStderr = stripAnsi(String(details.build_stderr ?? "")).trim();
    const hasBuildExitCode =
      details.build_exit_code !== null &&
      details.build_exit_code !== undefined &&
      String(details.build_exit_code) !== "";
    const buildExitCode = hasBuildExitCode ? Number(details.build_exit_code) : 0;
    const buildFailed =
      details.build_result === "failure" || (hasBuildExitCode && buildExitCode !== 0);

    if (buildFailed) {
      return {
        status: "compile_error",
        compilerError: buildStderr || buildStdout || stderr || "Compilation failed.",
        exitCode: buildExitCode || 1,
        durationMs,
        engine: cfg.label,
      };
    }

    if (details.result === "timeout") {
      const errText = stderr || "Execution timed out.";
      return {
        status: "runtime_error",
        stdout,
        stderr: errText,
        compilerError: errText,
        exitCode: 124,
        durationMs,
        engine: cfg.label,
      };
    }

    const hasExitCode =
      details.exit_code !== null &&
      details.exit_code !== undefined &&
      String(details.exit_code) !== "";
    const exitCode = hasExitCode ? Number(details.exit_code) : 0;

    if (details.result === "failure" || exitCode !== 0) {
      const errText = stderr || buildStderr || "Runtime execution failed.";
      return {
        status:
          lang === "python" && isPythonSyntaxError(errText)
            ? "compile_error"
            : "runtime_error",
        stdout,
        stderr: errText,
        compilerError: errText,
        exitCode: exitCode || 1,
        durationMs,
        engine: cfg.label,
      };
    }

    return {
      status: "success",
      stdout: formatSuccessStdout(stdout),
      stderr,
      exitCode: 0,
      durationMs,
      engine: cfg.label,
    };
  }

  throw new Error("Paiza.io polling timed out");
}

async function runViaGodbolt(
  lang: SupportedLanguage,
  code: string,
  stdin: string,
  startTime: number,
  parentSignal?: AbortSignal
): Promise<CompileResult> {
  const cfg = GODBOLT_COMPILERS[lang];
  const source = lang === "java" ? prepareJavaSource(code, "godbolt") : code;
  const reqCtl = createLinkedSignal(parentSignal, RACER_TIMEOUT_MS);

  let data: {
    stdout?: Array<{ text?: string }>;
    stderr?: Array<{ text?: string }>;
    buildResult?: { code?: number; stderr?: Array<{ text?: string }> };
    code?: number;
    didExecute?: boolean;
  };
  try {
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
      signal: reqCtl.signal,
    });

    if (!res.ok) {
      throw new Error(`Godbolt HTTP ${res.status}`);
    }

    data = await res.json();
  } finally {
    reqCtl.cleanup();
  }

  const durationMs = Date.now() - startTime;
  const joinLines = (arr: Array<{ text?: string }> | undefined): string =>
    Array.isArray(arr) ? arr.map((item) => item.text ?? "").join("\n") : "";

  const stdout = joinLines(data.stdout);
  const stderr = stripAnsi(joinLines(data.stderr)).trim();
  const buildErr = stripAnsi(joinLines(data.buildResult?.stderr)).trim();
  const buildCode = Number(data.buildResult?.code ?? 0);
  const exitCode = Number(data.code ?? 0);
  const didExecute = Boolean(data.didExecute);

  if (buildCode !== 0 || (!didExecute && (exitCode !== 0 || buildErr || stderr))) {
    return {
      status: "compile_error",
      compilerError: buildErr || stderr || "Compilation failed.",
      exitCode: buildCode || exitCode || 1,
      durationMs,
      engine: `Godbolt (${cfg.label})`,
    };
  }

  if (exitCode !== 0) {
    const errText = stderr || buildErr || "Runtime execution failed.";
    return {
      status:
        lang === "python" && isPythonSyntaxError(errText)
          ? "compile_error"
          : "runtime_error",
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
    stdout: formatSuccessStdout(stdout),
    stderr,
    exitCode: 0,
    durationMs,
    engine: `Godbolt (${cfg.label})`,
  };
}

async function runViaCodapi(
  lang: SupportedLanguage,
  code: string,
  startTime: number,
  parentSignal?: AbortSignal
): Promise<CompileResult> {
  const cfg = CODAPI_SANDBOXES[lang];
  const source = lang === "java" ? prepareJavaSource(code, "codapi") : code;
  const reqCtl = createLinkedSignal(parentSignal, RACER_TIMEOUT_MS);

  let data: { ok?: boolean; stdout?: string; stderr?: string };
  try {
    const res = await fetch("https://api.codapi.org/v1/exec", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sandbox: cfg.sandbox,
        command: "run",
        files: { "": source },
      }),
      signal: reqCtl.signal,
    });

    if (!res.ok) {
      throw new Error(`Codapi HTTP ${res.status}`);
    }

    data = await res.json();
  } finally {
    reqCtl.cleanup();
  }

  if (typeof data.ok !== "boolean") {
    throw new Error("Codapi returned an unexpected payload");
  }

  const durationMs = Date.now() - startTime;
  const stdout = String(data.stdout || "");
  const stderr = stripAnsi(String(data.stderr || "")).trim();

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
    stdout: formatSuccessStdout(stdout),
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
  const preparedCode = lang === "java" ? prepareJavaSource(code, "wandbox") : code;
  const raceController = new AbortController();

  try {
    return await Promise.any(
      cfg.compilers.map(async (compiler) => {
        const reqCtl = createLinkedSignal(raceController.signal, WANDBOX_TIMEOUT_MS);
        const payload: Record<string, string> = {
          compiler,
          code: preparedCode,
          stdin,
        };
        if (cfg.options) payload.options = cfg.options;

        let data: {
          compiler_error?: string;
          compiler_message?: string;
          program_error?: string;
          program_output?: string;
          status?: string | number;
        };
        try {
          const res = await fetch("https://wandbox.org/api/compile.json", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
            signal: reqCtl.signal,
          });

          if (!res.ok) throw new Error(`Wandbox HTTP ${res.status}`);
          data = await res.json();
        } finally {
          reqCtl.cleanup();
        }

        const durationMs = Date.now() - startTime;
        const compilerErr = stripAnsi(
          String(data.compiler_error || data.compiler_message || "")
        ).trim();
        const programErr = stripAnsi(String(data.program_error || "")).trim();
        const stdout = String(data.program_output || "");
        const exitCode = Number(data.status ?? 0);

        if (
          programErr.includes("catatonit:") ||
          programErr.includes("failed to exec pid1")
        ) {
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
          stdout: formatSuccessStdout(stdout),
          stderr: programErr,
          exitCode: 0,
          durationMs,
          engine: `Wandbox (${compiler})`,
        };
      })
    );
  } catch {
    return null;
  } finally {
    raceController.abort();
  }
}

export async function POST(req: NextRequest) {
  const startTime = Date.now();
  try {
    let body: { code?: unknown; language?: unknown; stdin?: unknown };
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        {
          status: "compile_error",
          compilerError: "Error: Invalid JSON request body.",
          exitCode: 1,
          durationMs: 0,
          engine: "none",
        },
        { status: 400 }
      );
    }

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
      const baseEngine = cached.engine.replace(/\s*\(Cached\)$/i, "");
      return NextResponse.json({
        ...cached,
        durationMs: Math.max(1, Date.now() - startTime),
        engine: `${baseEngine} (Cached)`,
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

    // 2. Race fastest cloud engines in parallel: Paiza.io + Godbolt (+ Codapi when stdin is empty).
    // For Java, only send to Paiza.io/Codapi when source targets `Main.java`; Godbolt handles any class name.
    const canUseMainJava = lang !== "java" || canRunAsMainJavaFile(code);
    const raceController = new AbortController();
    try {
      const racers: Promise<CompileResult>[] = [
        runViaGodbolt(lang, code, stdinStr, startTime, raceController.signal),
      ];
      if (canUseMainJava) {
        racers.push(runViaPaiza(lang, code, stdinStr, startTime, raceController.signal));
        if (!stdinStr.trim()) {
          racers.push(runViaCodapi(lang, code, startTime, raceController.signal));
        }
      }
      const fastResult = await Promise.any(racers);
      setCachedResult(cacheKey, fastResult);
      return NextResponse.json(fastResult);
    } catch {
      // All primary cloud racers failed; fall through to Wandbox fallback
    } finally {
      raceController.abort();
    }

    // 3. Wandbox fallback (only reached after all primary racers fail)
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
