import AskRyan from "@/components/AskRyan";
import { QUIPS } from "@/lib/quips";

export default function Home() {
  return (
    <div className="page">
      <header className="masthead">
        <div className="masthead-strip">
          <span>Late Edition</span>
          <span>{QUIPS.length} answers on file</span>
          <span>Price: your patience</span>
        </div>
        <a href="/" className="masthead-title">
          Ask Ryan
        </a>
        <p className="masthead-tag">The answer you were going to get anyway.</p>
      </header>

      <main>
        <AskRyan />
      </main>

      <footer className="footer">
        <p>
          <strong>Ask Ryan</strong> · Ask, nod, do what you were going to do.
        </p>
        <p>
          *For entertainment. Not professional advice. Actual Ryan not
          consulted. Questions are saved so we can laugh at them later; don&rsquo;t
          type anything private.
        </p>
      </footer>
    </div>
  );
}
