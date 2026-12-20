import { after, NextResponse } from "next/server";
import { pickQuip, routeCategory } from "@/lib/pick";
import { logAsk } from "@/lib/log";
import { pickRandi } from "@/lib/randi";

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

// "iPhone, iOS 18.1, Safari" from a user-agent string. Best effort: phones do
// not report their exact model, so screen size is logged alongside as a hint.
function describeDevice(ua: string | null): string | null {
  if (!ua) return null;
  const v = (m: RegExpMatchArray | null) =>
    m?.[1] ? " " + m[1].replace(/_/g, ".") : "";
  let os = "Unknown";
  let hardware = "Computer";
  if (/iPhone/.test(ua)) {
    hardware = "iPhone";
    os = "iOS" + v(ua.match(/OS (\d+[_.\d]*)/));
  } else if (/iPad/.test(ua)) {
    hardware = "iPad";
    os = "iPadOS" + v(ua.match(/OS (\d+[_.\d]*)/));
  } else if (/Android/.test(ua)) {
    const model = ua.match(/Android [\d.]+; ([^;)]+?)(?: Build|[;)])/)?.[1];
    hardware = model && model !== "K" ? model.trim() : "Android phone";
    os = "Android" + v(ua.match(/Android ([\d.]+)/));
  } else if (/Macintosh/.test(ua)) {
    hardware = "Mac";
    os = "macOS" + v(ua.match(/Mac OS X (\d+[_.\d]*)/));
  } else if (/Windows/.test(ua)) {
    hardware = "PC";
    os = "Windows";
  } else if (/Linux/.test(ua)) {
    os = "Linux";
  }
  const browser = /FBAN|FBAV|Instagram/.test(ua)
    ? "Facebook/Instagram in-app"
    : /EdgA?\//.test(ua)
      ? "Edge"
      : /CriOS|Chrome\//.test(ua)
        ? "Chrome"
        : /FxiOS|Firefox\//.test(ua)
          ? "Firefox"
          : /Safari\//.test(ua)
            ? "Safari"
            : "Other";
  return `${hardware}, ${os}, ${browser}`;
}

// Vercel sends the city URL-encoded ("New%20York").
function decode(value: string | null): string | null {
  if (!value) return null;
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function shortText(value: unknown, pattern: RegExp): string | null {
  return typeof value === "string" && pattern.test(value) ? value : null;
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
      { error: "Ask an actual question. Ryan can't read minds. Ask anyone." },
      { status: 400 },
    );
  }
  if (question.length > MAX_QUESTION) {
    return NextResponse.json(
      { error: "Too long. Ryan stopped listening around the second sentence." },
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

  const ip =
    request.headers.get("x-real-ip")?.trim() ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    null;
  const userAgent = request.headers.get("user-agent");
  if (throttled(sessionId ?? ip ?? "anon")) {
    return NextResponse.json(
      {
        error:
          "Easy, tiger. Ryan does one bad idea at a time. Give him a minute.",
      },
      { status: 429 },
    );
  }

  // Randi mode ignores the question on purpose (and skips the gaming rule).
  const persona = input.persona === "randi" ? "randi" : "ryan";
  const quip =
    persona === "randi"
      ? pickRandi(avoid, round)
      : pickQuip(question, avoid, round);

  // Log after the response is sent so a slow database never slows the answer.
  after(() =>
    logAsk({
      question,
      quip_id: quip.id,
      quip_text: quip.text,
      quip_category: quip.category,
      matched_category: persona === "randi" ? null : routeCategory(question),
      persona,
      source,
      ask_round: round,
      session_id: sessionId,
      country: clip(request.headers.get("x-vercel-ip-country"), 2),
      referrer: clip(request.headers.get("referer"), 300),
      user_agent: clip(userAgent, 300),
      ip: clip(ip, 45),
      city: clip(decode(request.headers.get("x-vercel-ip-city")), 80),
      region: clip(request.headers.get("x-vercel-ip-country-region"), 10),
      device: describeDevice(userAgent),
      screen: shortText(input.screen, /^\d{2,5}x\d{2,5}@[\d.]{1,4}$/),
      timezone: shortText(input.timezone, /^[\w+\-/]{1,64}$/),
      language: clip(
        request.headers.get("accept-language")?.split(",")[0] ?? null,
        20,
      ),
    }),
  );

  return NextResponse.json({
    id: quip.id,
    title: quip.title,
    sub: quip.sub,
  });
}
