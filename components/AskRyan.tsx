"use client";

import { useEffect, useRef, useState } from "react";
import RyanIllustration from "./RyanIllustration";
import { pickQuip } from "@/lib/pick";

const MAX = 500;
const THINK_MS = 900;

const EXAMPLES = [
  "Did you take out the trash?",
  "Where should we eat?",
  "Are you even listening?",
  "Should we buy it?",
];

const THINKING_LINES = [
  "Ryan is thinking. Allegedly.",
  "Ryan is adjusting his cap.",
  "Ryan heard you. Processing.",
  "Ryan is stroking his beard.",
];

type Phase = "idle" | "thinking" | "answered";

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

export default function AskRyan() {
  const [question, setQuestion] = useState("");
  const [asked, setAsked] = useState("");
  const [answer, setAnswer] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [thinkingLine, setThinkingLine] = useState(THINKING_LINES[0]);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const seen = useRef<string[]>([]);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const answerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (phase === "answered") {
      answerRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [phase]);

  async function ask(text: string, source: "typed" | "example") {
    const q = text.trim();
    if (!q) {
      setError("Ask an actual question. Ryan can't read minds. Ask anyone.");
      inputRef.current?.focus();
      return;
    }
    if (phase === "thinking") return;

    setError("");
    setCopied(false);
    setAsked(q);
    setThinkingLine(
      THINKING_LINES[Math.floor(Math.random() * THINKING_LINES.length)],
    );
    setPhase("thinking");

    const wait = new Promise((r) => setTimeout(r, THINK_MS));
    let quip: { id: string; text: string };

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: q,
          source,
          sessionId: getSessionId(),
          avoid: seen.current,
        }),
      });
      if (res.status === 429) {
        const data = await res.json().catch(() => ({}));
        await wait;
        setError(data.error || "Easy. Ryan needs a minute.");
        setPhase(answer ? "answered" : "idle");
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      quip = await res.json();
    } catch {
      // Offline or the API is down: Ryan still answers, the ask just isn't logged.
      quip = pickQuip(q, seen.current);
    }

    await wait;
    seen.current = [quip.id, ...seen.current].slice(0, 30);
    setAnswer(quip.text);
    setPhase("answered");
  }

  function reset() {
    setQuestion("");
    setError("");
    setCopied(false);
    setPhase("idle");
    inputRef.current?.focus();
  }

  async function copy() {
    const text = `Q: ${asked}\nRyan: "${answer}"\n\naskryan · ${location.host}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Couldn't copy. Ryan blames the browser.");
    }
  }

  const thinking = phase === "thinking";

  return (
    <div className="column">
      <figure className="portrait">
        <RyanIllustration thinking={thinking} />
        <figcaption>
          <strong>Ryan.</strong> Husband. Columnist. Credentials pending.
        </figcaption>
      </figure>

      <div className="desk">
        <p className="eyebrow">An advice column, from a husband</p>
        <h1>
          Have you
          <br />
          asked <em>Ryan?</em>
        </h1>
        <p className="lede">
          Life is complicated. Ryan&rsquo;s answer usually isn&rsquo;t. Ask him
          anything. He&rsquo;ll respond right away, with total confidence, and
          only sometimes to the question you asked.
        </p>

        <form
          className="ask"
          onSubmit={(e) => {
            e.preventDefault();
            ask(question, "typed");
          }}
        >
          <div className="ask-head">
            <label htmlFor="question">What&rsquo;s on your mind?</label>
            <span className="status">
              <i aria-hidden="true" />
              {thinking ? "Ryan is “listening”" : "Ryan is available"}
            </span>
          </div>
          <textarea
            id="question"
            ref={inputRef}
            value={question}
            maxLength={MAX}
            rows={3}
            placeholder="Your question"
            aria-describedby="question-count"
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                ask(question, "typed");
              }
            }}
          />
          <div className="ask-foot">
            <span id="question-count" className="count">
              {question.length} / {MAX}
            </span>
            <button type="submit" className="btn btn--primary" disabled={thinking}>
              {thinking ? "Asking…" : "Ask Ryan"}
            </button>
          </div>
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          <p className="fine">Free advice. Confidence level: unearned.*</p>
        </form>

        <div className="answer-slot" ref={answerRef} aria-live="polite">
          {thinking && (
            <div className="answer answer--thinking">
              <p className="answer-label">One sec</p>
              <p className="answer-thinking">{thinkingLine}</p>
            </div>
          )}
          {phase === "answered" && (
            <div className="answer" key={answer}>
              <p className="answer-label">Ryan says</p>
              <p className="answer-q">&ldquo;{asked}&rdquo;</p>
              <blockquote>{answer}</blockquote>
              <div className="answer-actions">
                <button type="button" className="btn btn--ghost" onClick={copy}>
                  {copied ? "Copied" : "Copy answer"}
                </button>
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={() => ask(asked, "typed")}
                >
                  Ask again
                </button>
                <button type="button" className="btn btn--ghost" onClick={reset}>
                  New question
                </button>
              </div>
            </div>
          )}
        </div>

        <section className="examples" aria-labelledby="examples-title">
          <h2 id="examples-title">Try a question</h2>
          <p>Even if you already know what he&rsquo;ll say.</p>
          <ul>
            {EXAMPLES.map((ex) => (
              <li key={ex}>
                <button
                  type="button"
                  className="chip"
                  disabled={thinking}
                  onClick={() => {
                    setQuestion(ex);
                    ask(ex, "example");
                  }}
                >
                  {ex}
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
