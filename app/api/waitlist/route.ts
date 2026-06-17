import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

// Run on the Node.js runtime so the local-file fallback is available in dev.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Entry = {
  email: string;
  name?: string;
  source?: string;
  ts: string;
};

// Reasonable, permissive email check (full RFC validation is not worth it here).
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const DATA_DIR = path.join(process.cwd(), "data");
const STORE = path.join(DATA_DIR, "waitlist.local.json");

async function readStore(): Promise<Entry[]> {
  try {
    const raw = await fs.readFile(STORE, "utf8");
    return JSON.parse(raw) as Entry[];
  } catch {
    return [];
  }
}

async function appendLocal(entry: Entry): Promise<"added" | "duplicate" | "skipped"> {
  // On read-only/serverless filesystems this will throw — that's fine, the
  // webhook is the production path. We never let a storage hiccup fail the
  // user's submission.
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const list = await readStore();
    if (list.some((e) => e.email === entry.email)) return "duplicate";
    list.push(entry);
    await fs.writeFile(STORE, JSON.stringify(list, null, 2));
    return "added";
  } catch {
    return "skipped";
  }
}

async function forwardWebhook(entry: Entry): Promise<void> {
  const url = process.env.WAITLIST_WEBHOOK_URL;
  if (!url) return;
  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entry),
      // Don't hang the request on a slow downstream automation.
      signal: AbortSignal.timeout(8000),
    });
  } catch (err) {
    console.error("[waitlist] webhook forward failed:", err);
  }
}

export async function POST(req: Request) {
  let body: { email?: unknown; name?: unknown; source?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const name =
    typeof body.name === "string" && body.name.trim() ? body.name.trim().slice(0, 120) : undefined;
  const source =
    typeof body.source === "string" && body.source.trim()
      ? body.source.trim().slice(0, 60)
      : "landing";

  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 422 }
    );
  }

  const entry: Entry = { email, name, source, ts: new Date().toISOString() };

  const stored = await appendLocal(entry);
  if (stored === "duplicate") {
    return NextResponse.json({
      ok: true,
      duplicate: true,
      message: "You're already on the list — beautiful. We'll be in touch soon.",
    });
  }

  await forwardWebhook(entry);

  if (!process.env.WAITLIST_WEBHOOK_URL && stored === "skipped") {
    // No webhook configured and no writable filesystem: still acknowledge the
    // user, but make the gap visible to the operator in logs.
    console.warn(
      "[waitlist] No WAITLIST_WEBHOOK_URL set and local store unavailable. Submission:",
      entry
    );
  }

  return NextResponse.json({
    ok: true,
    message: "You're on the list. Welcome to the founding circle of Ascendher.",
  });
}
