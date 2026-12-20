"use client";

import { useEffect, useRef, useState } from "react";
import { PersonaMark } from "./PersonaMark";
import RyanIllustration from "./RyanIllustration";
import RandiIllustration from "./RandiIllustration";
import { pickQuip } from "@/lib/pick";
import { pickRandi } from "@/lib/randi";
import { PERSONAS, type PersonaKey } from "@/lib/personas";

const MAX = 500;
const THINK_MS = 1400;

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
const MEMORY_MAX = 200;
type Memory = { asks: Record<string, number>; seen: string[] };

function loadMemory(key: string): Memory {
  try {
    const raw = JSON.parse(localStorage.getItem(key) || "{}");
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

function saveMemory(key: string, m: Memory) {
  try {
    // Oldest questions fall off first (insertion order).
    const keys = Object.keys(m.asks);
    for (const k of keys.slice(0, Math.max(0, keys.length - MEMORY_MAX))) {
      delete m.asks[k];
    }
    localStorage.setItem(key, JSON.stringify(m));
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

export default function AskRyan({
  persona = "ryan",
}: {
  persona?: PersonaKey;
}) {
  const P = PERSONAS[persona];
  const SUGGESTIONS = P.suggestions;
  const Illustration = persona === "randi" ? RandiIllustration : RyanIllustration;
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
    const m = loadMemory(P.memoryKey);
    asks.current = m.asks;
    seen.current = m.seen;
  }, [P.memoryKey]);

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
  }, [rotating, SUGGESTIONS.length]);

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
      setError(P.emptyError);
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
          persona,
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
data.error || P.busyError,
        );
        setPhase(answer ? "answered" : "idle");
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      quip = await res.json();
    } catch {
      // Offline or the API is down: Ryan still answers, the ask just isn't logged.
      quip =
        persona === "randi"
          ? pickRandi(seen.current, round)
          : pickQuip(q, seen.current, round);
    }

    await wait;
    // Re-insert so the most recently asked question is the last to be forgotten.
    delete asks.current[key];
    asks.current[key] = round + 1;
    seen.current = [quip.id, ...seen.current].slice(0, 30);
    saveMemory(P.memoryKey, { asks: asks.current, seen: seen.current });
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
    const text = `Q: ${asked}\n${P.name}: "${P.opener}"\n${P.name}: "${line}${P.closer ? " " + P.closer : ""}"\n\nhaveyouaskedryan.com${P.path === "/" ? "" : P.path}`;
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
P.copyError,
      );
    }
  }

  const thinking = phase === "thinking";

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">{P.eyebrow}</p>
          <h1>
            Have you{" "}
            <br />
            asked <em>{P.name}?</em>
          </h1>
          <p className="lede">
            {P.lede}
          </p>
        </div>
        <figure className="portrait">
          <Illustration thinking={thinking} />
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
              {thinking ? P.statusThinking : P.statusIdle}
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
            {thinking ? P.buttonBusy : `Ask ${P.name}`}
            <PersonaMark persona={persona} />
          </button>

          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          <p className="fine">{P.fine}</p>
        </form>

        <div className="answer-slot" ref={answerRef} aria-live="polite">
          {phase !== "idle" && (
            <div className="advice">
              <div className="advice-head">
                <span className="badge" aria-hidden="true">
                  <Illustration thinking={thinking} />
                </span>
                <span>{P.adviceHead}</span>
              </div>
              <p className="advice-q">{asked}</p>

              {thinking ? (
                <div className="advice-box advice-box--thinking">
                  <p className="advice-kicker">{P.thinkingKicker}</p>
                  <p className="advice-title">&ldquo;{P.opener}&rdquo;</p>
                </div>
              ) : (
                answer && (
                  <div className="advice-box" key={answer.id}>
                    <p className="advice-kicker">
                      {P.name}: &ldquo;{P.opener}&rdquo;
                    </p>
                    <p className="advice-title">{withBruh(answer.title)}</p>
                    {answer.sub && <p className="advice-sub">{withBruh(answer.sub)}</p>}
                    {P.closer && <p className="advice-closer">{P.closer}</p>}
                  </div>
                )
              )}

              {!thinking && answer && (
                <div className="advice-actions">
                  <button type="button" className="btn-ghost" onClick={copy}>
                    {copied ? "Copied" : canShare ? P.shareLabel : P.copyLabel}
                  </button>
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={() => ask(asked, "typed")}
                  >
                    {P.anotherLabel}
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
        <p>{P.examplesSub}</p>
        <ul>
          {P.examples.map((ex) => (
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
