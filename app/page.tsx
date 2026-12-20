import AskRyan from "@/components/AskRyan";
import { DevilHeart } from "@/components/DevilHeart";

export default function Home() {
  return (
    <div className="page">
      <header className="top">
        <a href="./" className="logo">
          <DevilHeart className="logo-mark" />
          Ask Ryan
        </a>
        <span className="top-tag">The advice you shouldn&rsquo;t take.</span>
      </header>

      <main>
        <AskRyan />
      </main>

      <footer className="footer">
        <p>
          <strong>haveyouaskedryan.com</strong> · Ask, ignore, repeat.
        </p>
        <p>
          *For entertainment only. Ryan is not a professional anything. No
          wives were consulted, on purpose. Questions are saved so we can laugh
          at them later, along with your IP address, rough location and device,
          so don&rsquo;t type anything private.
        </p>
      </footer>
    </div>
  );
}
