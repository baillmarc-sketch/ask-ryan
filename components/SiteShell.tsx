import AskRyan from "./AskRyan";
import { PersonaMark } from "./PersonaMark";
import { PERSONAS, type PersonaKey } from "@/lib/personas";

// The whole page for either persona: top bar, the ask form, footer.
export default function SiteShell({ persona }: { persona: PersonaKey }) {
  const P = PERSONAS[persona];
  const other = PERSONAS[persona === "ryan" ? "randi" : "ryan"];
  return (
    <div className={persona === "ryan" ? "page" : `page theme-${persona}`}>
      <header className="top">
        <a href={P.path} className="logo">
          <PersonaMark persona={persona} className="logo-mark" />
          Ask {P.name}
        </a>
        <span className="top-tag">{P.tagline}</span>
      </header>

      <main>
        <AskRyan persona={persona} />
      </main>

      <footer className="footer">
        <p>
          <strong>haveyouaskedryan.com</strong> · {P.footerLine}{" "}
          <a href={other.path} className="footer-link">
            Or ask {other.name}.
          </a>
        </p>
        <p>{P.disclaimer}</p>
      </footer>
    </div>
  );
}
