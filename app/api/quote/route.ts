import { NextRequest, NextResponse } from "next/server";
import { LeadMailer } from "@/lib/lead-mailer";

// Basic in-memory rate limit: blocks obvious burst spam without needing
// Redis for a single-location marketing site. Resets on redeploy — fine
// for this scale. If you outgrow it, swap for Upstash or similar.
const submissions = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_PER_WINDOW = 5;

function isRateLimited(ip: string) {
  const now = Date.now();
  const timestamps = (submissions.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  timestamps.push(now);
  submissions.set(ip, timestamps);
  return timestamps.length > MAX_PER_WINDOW;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") ?? "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const parsed = await LeadMailer.parse(formData);
  if (parsed.status === "spam") {
    // Pretend it worked so a bot cannot tell the honeypot fired.
    return NextResponse.json({ ok: true });
  }
  if (parsed.status === "invalid") {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  try {
    await LeadMailer.send(parsed.submission);
  } catch (err) {
    console.error(
      "Lead email failed:",
      err instanceof Error ? err.message : err
    );
    // Do not show a success confirmation when the email was not sent.
    return NextResponse.json(
      { error: "Unable to send quote request" },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
