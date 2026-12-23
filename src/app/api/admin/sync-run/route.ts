import { NextResponse } from "next/server";
import { execFile, execFileSync } from "child_process";
import fs from "fs";
import path from "path";
import { promisify } from "util";
import { getServerSession, hasRole } from "@/lib/auth";

const execFileAsync = promisify(execFile);

let isSyncRunning = false;

function hasSyncDeps(pythonExe: string): boolean {
  try {
    execFileSync(
      pythonExe,
      ["-c", "import feedparser, pymysql, bs4, requests, dotenv"],
      { stdio: "ignore", timeout: 5000, windowsHide: true }
    );
    return true;
  } catch {
    return false;
  }
}

function resolvePythonExecutable(): string {
  if (process.env.PYTHON_EXECUTABLE && fs.existsSync(process.env.PYTHON_EXECUTABLE)) {
    return process.env.PYTHON_EXECUTABLE;
  }
  const candidates: string[] = [];
  const localAppData = process.env.LOCALAPPDATA;
  if (localAppData) {
    const pyRoot = path.join(localAppData, "Programs", "Python");
    if (fs.existsSync(pyRoot)) {
      const dirs = fs
        .readdirSync(pyRoot)
        .filter((d) => d.startsWith("Python"))
        .sort()
        .reverse();
      for (const dir of dirs) {
        const candidate = path.join(pyRoot, dir, "python.exe");
        if (fs.existsSync(candidate)) {
          candidates.push(candidate);
        }
      }
    }
  }
  for (const candidate of candidates) {
    if (hasSyncDeps(candidate)) {
      return candidate;
    }
  }
  return candidates[0] || "python";
}

export async function POST() {
  try {
    const session = await getServerSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (!hasRole(session, ["admin", "editor"])) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    if (isSyncRunning) {
      return NextResponse.json(
        { error: "A sync job is already running. Please wait." },
        { status: 409 }
      );
    }

    const scriptPath = path.join(process.cwd(), "scripts", "nightly_news_sync.py");
    if (!fs.existsSync(scriptPath)) {
      return NextResponse.json(
        { error: "Sync script not found at scripts/nightly_news_sync.py" },
        { status: 500 }
      );
    }

    isSyncRunning = true;
    const pythonExe = resolvePythonExecutable();

    try {
      const { stdout, stderr } = await execFileAsync(pythonExe, [scriptPath], {
        cwd: process.cwd(),
        timeout: 120000,
        windowsHide: true,
      });

      const combined = [stdout, stderr].filter(Boolean).join("\n").trim();
      const summaryLine =
        combined
          .split(/\r?\n/)
          .reverse()
          .find((l) => l.includes("Sync complete")) || "Sync job completed.";

      return NextResponse.json({
        ok: true,
        summary: summaryLine,
        output: combined,
      });
    } finally {
      isSyncRunning = false;
    }
  } catch (err) {
    isSyncRunning = false;
    console.error("Manual sync run error:", err);
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Failed to run nightly_news_sync.py",
      },
      { status: 500 }
    );
  }
}
