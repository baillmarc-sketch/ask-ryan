"use client";

import { useEffect, useRef, useState } from "react";
import { DevilHeart } from "./DevilHeart";
import RyanIllustration from "./RyanIllustration";
import { pickQuip } from "@/lib/pick";

const MAX = 500;
const THINK_MS = 1400;

// Ryan consults the computer before every single answer. House rule.
const COMPUTA = "Computa, what should I do?";

const EXAMPLES = [
  { icon: "📺", text: "Should I buy the bigger TV?" },
  { icon: "🎮", text: "Should I buy a PS5?" },
  { icon: "🗑️", text: "Did you take out the trash?" },
  { icon: "🍕", text: "What should we eat?" },
];

// Starter questions that rotate through the empty box. Hit Ask and the one
// showing gets asked. Add or cut freely, order is the rotation order.
const SUGGESTIONS = [
  "Should I buy it?",
  "Do I need a bigger TV?",
  "Should I tell her what the grill cost?",
  "Is it too late for a second dinner?",
  "Should I buy an Xbox?",
  "Can the trash wait until tomorrow?",
  "Do I really need to ask for directions?",
  "Is one more beer a good idea?",
  "Should I start the deck this weekend?",
  "Was I right, though?",
  "Should we just order pizza?",
  "Can I fix it myself?",
  "Do I need another hat?",
  "Should I text the group chat about Vegas?",
  "Where are my keys this time?",
  "Should I shave the beard?",
  "Should I buy GTA 6?",
  "Is a fourth cooler too many coolers?",
  "Should I mow, or does it look fine?",
  "Do I need a truck?",
];
const ROTATE_MS = 5000;

type Phase = "idle" | "thinking" | "answered";
type Answer = { id: string; title: string; sub: string };

function getSessionId(): string | null {
  try {
    let id = localStorage.getItem("ask-ryan-session");
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem("ask-ryan-session", id);
    }
    return id;
  } catch {
    return null;
  }
}

// Ryan remembers. Per-browser memory of how many times each question has been
// asked and which quips were served, so escalation survives a refresh and
// picks up when the same question comes back days later.
const MEMORY_KEY = "ask-ryan-memory";
const MEMORY_MAX = 200;
type Memory = { asks: Record<string, number>; seen: string[] };

function loadMemory(): Memory {
  try {
    const raw = JSON.parse(localStorage.getItem(MEMORY_KEY) || "{}");
    const asks: Record<string, number> = {};
    if (raw.asks && typeof raw.asks === "object") {
      for (const [k, v] of Object.entries(raw.asks)) {
        if (typeof v === "number" && v > 0) asks[k] = Math.min(50, Math.floor(v));
      }
    }
    const seen = Array.isArray(raw.seen)
      ? raw.seen.filter((x: unknown) => typeof x === "string").slice(0, 30)
      : [];
    return { asks, seen };
  } catch {
    return { asks: {}, seen: [] };
  }
}

function saveMemory(m: Memory) {
  try {
    // Oldest questions fall off first (insertion order).
    const keys = Object.keys(m.asks);
    for (const k of keys.slice(0, Math.max(0, keys.length - MEMORY_MAX))) {
      delete m.asks[k];
    }
    localStorage.setItem(MEMORY_KEY, JSON.stringify(m));
  } catch {
    // Private mode or storage full: Ryan forgets, nothing breaks.
  }
}

// House style: every "bruh" in a quip is set in italics.
function withBruh(text: string) {
  return text
    .split(/\b(bruh)\b/i)
    .map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part));
}

// Screen size and timezone go in the log so askers can be told apart.
function deviceHints() {
  try {
    return {
      screen: `${screen.width}x${screen.height}@${window.devicePixelRatio || 1}`,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    };
  } catch {
    return {};
  }
}

const normalize = (q: string) => q.trim().toLowerCase().replace(/\s+/g, " ");

export default function AskRyan() {
  const [question, setQuestion] = useState("");
  const [asked, setAsked] = useState("");
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");
  // Phones get the native share sheet instead of a silent clipboard copy.
  const [canShare, setCanShare] = useState(false);
  const [hint, setHint] = useState(0);
  const seen = useRef<string[]>([]);
  // Times each question has been asked before, ever. Drives escalation.
  const asks = useRef<Record<string, number>>({});
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const answerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCanShare(
      typeof navigator.share === "function" &&
        window.matchMedia("(pointer: coarse)").matches,
    );
  }, []);

  useEffect(() => {
    const m = loadMemory();
    asks.current = m.asks;
    seen.current = m.seen;
  }, []);

  useEffect(() => {
    if (phase !== "idle") {
      answerRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [phase, answer]);

  // Rotate the starter question while the box is empty and Ryan is free.
  const rotating = question === "" && phase !== "thinking";
  useEffect(() => {
    if (!rotating) return;
    const t = setInterval(
      () => setHint((i) => (i + 1) % SUGGESTIONS.length),
      ROTATE_MS,
    );
    return () => clearInterval(t);
  }, [rotating]);

  // Empty box: ask whatever starter question is showing.
  function submit() {
    if (question.trim()) return ask(question, "typed");
    const starter = SUGGESTIONS[hint];
    setQuestion(starter);
    return ask(starter, "example");
  }

  async function ask(text: string, source: "typed" | "example") {
    const q = text.trim();
    if (!q) {
      setError("Ask an actual question. Ryan can't read minds. Ask anyone.");
      inputRef.current?.focus();
      return;
    }
    if (phase === "thinking") return;

    const key = normalize(q);
    const round = Math.min(50, asks.current[key] ?? 0);

    // Drop the phone keyboard so it does not sit on top of the answer.
    // Desktop keeps focus where it was for keyboard users.
    if (window.matchMedia("(pointer: coarse)").matches) inputRef.current?.blur();

    setError("");
    setCopied(false);
    setCopyError("");
    setAsked(q);
    setPhase("thinking");

    const wait = new Promise((r) => setTimeout(r, THINK_MS));
    let quip: Answer;

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: q,
          source,
          round,
          sessionId: getSessionId(),
          avoid: seen.current,
          ...deviceHints(),
        }),
      });
      if (res.status === 429) {
        const data = await res.json().catch(() => ({}));
        await wait;
        setError(
          data.error ||
            "Easy, tiger. Ryan does one bad idea at a time. Give him a minute.",
        );
        setPhase(answer ? "answered" : "idle");
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      quip = await res.json();
    } catch {
      // Offline or the API is down: Ryan still answers, the ask just isn't logged.
      quip = pickQuip(q, seen.current, round);
    }

    await wait;
    // Re-insert so the most recently asked question is the last to be forgotten.
    delete asks.current[key];
    asks.current[key] = round + 1;
    seen.current = [quip.id, ...seen.current].slice(0, 30);
    saveMemory({ asks: asks.current, seen: seen.current });
    setAnswer({ id: quip.id, title: quip.title, sub: quip.sub });
    setPhase("answered");
  }

  function reset() {
    setQuestion("");
    setError("");
    setCopied(false);
    setCopyError("");
    setPhase("idle");
    inputRef.current?.focus();
  }

  async function copy() {
    if (!answer) return;
    const line = answer.sub ? `${answer.title} ${answer.sub}` : answer.title;
    const text = `Q: ${asked}\nRyan: "${COMPUTA}"\nRyan: "${line}"\n\nhaveyouaskedryan.com`;
    setCopyError("");
    if (canShare) {
      try {
        await navigator.share({ text });
        return;
      } catch (err) {
        // Closing the share sheet is not an error. Anything else: fall back to copy.
        if ((err as Error)?.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopyError(
        "Couldn't copy. Ryan blames the browser. The browser blames Ryan.",
      );
    }
  }

  const thinking = phase === "thinking";

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Bad advice, from a husband</p>
          <h1>
            Have you{" "}
            <br />
            asked <em>Ryan?</em>
          </h1>
          <p className="lede">
            Life is complicated. Bad decisions aren&rsquo;t. Ask Ryan anything.
            He&rsquo;ll consult his computer, then tell you to do whatever you
            were going to do anyway.
          </p>
        </div>
        <figure className="portrait">
          <RyanIllustration thinking={thinking} />
        </figure>
      </section>

      <section className="card">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <div className="card-head">
            <label htmlFor="question">What&rsquo;s on your mind?</label>
            <span className="status">
              <i aria-hidden="true" />
              {thinking ? "Ryan is “listening”" : "Bad ideas available"}
            </span>
          </div>

          <div className="field">
            <textarea
              id="question"
              ref={inputRef}
              value={question}
              maxLength={MAX}
              rows={3}
              placeholder={SUGGESTIONS[hint]}
              enterKeyHint="send"
              aria-describedby="question-count"
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  submit();
                }
              }}
            />
            <span
              id="question-count"
              className={question ? "count" : "count count--hint"}
            >
              {question
                ? `${question.length} / ${MAX}`
                : "No question? Just hit Ask."}
            </span>
          </div>

          <button type="submit" className="btn-primary" aria-disabled={thinking}>
            {thinking ? "Asking…" : "Ask Ryan"}
            <DevilHeart />
          </button>

          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          <p className="fine">Free advice. A suspiciously low success rate.*</p>
        </form>

        <div className="answer-slot" ref={answerRef} aria-live="polite">
          {phase !== "idle" && (
            <div className="advice">
              <div className="advice-head">
                <span className="badge" aria-hidden="true">
                  <RyanIllustration thinking={thinking} />
                </span>
                <span>Your unofficial advice</span>
              </div>
              <p className="advice-q">{asked}</p>

              {thinking ? (
                <div className="advice-box advice-box--thinking">
                  <p className="advice-kicker">Ryan, to his computer</p>
                  <p className="advice-title">&ldquo;{COMPUTA}&rdquo;</p>
                </div>
              ) : (
                answer && (
                  <div className="advice-box" key={answer.id}>
                    <p className="advice-kicker">
                      Ryan: &ldquo;{COMPUTA}&rdquo;
                    </p>
                    <p className="advice-title">{withBruh(answer.title)}</p>
                    {answer.sub && <p className="advice-sub">{withBruh(answer.sub)}</p>}
                  </div>
                )
              )}

              {!thinking && answer && (
                <div className="advice-actions">
                  <button type="button" className="btn-ghost" onClick={copy}>
                    {copied ? "Copied" : canShare ? "Share advice" : "Copy advice"}
                  </button>
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={() => ask(asked, "typed")}
                  >
                    Another opinion
                  </button>
                  <button type="button" className="btn-ghost" onClick={reset}>
                    Ask another question
                  </button>
                </div>
              )}
              {copyError && (
                <p className="advice-note" role="alert">
                  {copyError}
                </p>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="examples" aria-labelledby="examples-title">
        <h2 id="examples-title">Try a question</h2>
        <p>Ryan&rsquo;s heard worse. Mostly from Ryan.</p>
        <ul>
          {EXAMPLES.map((ex) => (
            <li key={ex.text}>
              <button
                type="button"
                className="example"
                disabled={thinking}
                onClick={() => {
                  setQuestion(ex.text);
                  ask(ex.text, "example");
                }}
              >
                <span className="example-icon" aria-hidden="true">
                  {ex.icon}
                </span>
                {ex.text}
              </button>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
