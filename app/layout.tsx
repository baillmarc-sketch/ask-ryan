import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Newsreader, Playfair_Display } from "next/font/google";
import "./globals.css";

const display = Playfair_Display({
  subsets: ["latin"],
  weight: ["800", "900"],
  style: ["normal", "italic"],
  variable: "--font-display",
});
const body = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-body",
});
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

const description =
  "An advice column, from a husband. Ask Ryan anything. He'll answer right away, with total confidence.";

export const metadata: Metadata = {
  title: "Ask Ryan · The answer you were going to get anyway",
  description,
  openGraph: {
    title: "Ask Ryan",
    description,
    type: "website",
  },
  twitter: { card: "summary", title: "Ask Ryan", description },
};

export const viewport: Viewport = {
  themeColor: "#F3EEE3",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
