import { after, NextResponse } from "next/server";
import { pickQuip, routeCategory } from "@/lib/pick";
import { logAsk } from "@/lib/log";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_QUESTION = 500;

// Per-instance throttle. Stops a stuck client or a lazy script from flooding
// the log. Not a real rate limiter (instances do not share memory); see PRD.
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 20;
const hits = new Map<string, number[]>();

function throttled(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

function clip(value: string | null, max: number): string | null {
  return value ? value.slice(0, max) : null;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }

  const input = (body ?? {}) as Record<string, unknown>;
  const question =
    typeof input.question === "string" ? input.question.trim() : "";
  if (!question) {
    return NextResponse.json(
      { error: "Ask an actual question." },
      { status: 400 },
    );
  }
  if (question.length > MAX_QUESTION) {
    return NextResponse.json(
      { error: "Too long. Ryan stopped listening." },
      { status: 400 },
    );
  }

  const sessionId =
    typeof input.sessionId === "string" && /^[\w-]{8,64}$/.test(input.sessionId)
      ? input.sessionId
      : null;
  const avoid = Array.isArray(input.avoid)
    ? input.avoid.filter((v): v is string => typeof v === "string").slice(0, 30)
    : [];
  const source = input.source === "example" ? "example" : "typed";
  const round =
    typeof input.round === "number" && Number.isFinite(input.round)
      ? Math.max(0, Math.min(50, Math.floor(input.round)))
      : 0;

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (throttled(sessionId ?? ip ?? "anon")) {
    return NextResponse.json(
      { error: "Easy. Ryan needs a minute." },
      { status: 429 },
    );
  }

  const quip = pickQuip(question, avoid, round);

  // Log after the response is sent so a slow database never slows the answer.
  // The IP is used for the throttle above and is never stored.
  after(() =>
    logAsk({
      question,
      quip_id: quip.id,
      quip_text: quip.text,
      quip_category: quip.category,
      matched_category: routeCategory(question),
      source,
      ask_round: round,
      session_id: sessionId,
      country: clip(request.headers.get("x-vercel-ip-country"), 2),
      referrer: clip(request.headers.get("referer"), 300),
      user_agent: clip(request.headers.get("user-agent"), 300),
    }),
  );

  return NextResponse.json({
    id: quip.id,
    title: quip.title,
    sub: quip.sub,
  });
}
