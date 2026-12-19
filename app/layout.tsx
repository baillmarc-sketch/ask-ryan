import type { Metadata, Viewport } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const ui = Inter({ subsets: ["latin"], variable: "--font-ui" });
const serif = Source_Serif_4({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const description =
  "Bad advice, from a husband. Ask Ryan anything. He'll point you toward whatever you were going to do anyway.";

export const metadata: Metadata = {
  title: "Ask Ryan · The advice you shouldn't take",
  description,
  openGraph: {
    title: "Ask Ryan",
    description,
    type: "website",
  },
  twitter: { card: "summary", title: "Ask Ryan", description },
};

export const viewport: Viewport = {
  themeColor: "#100909",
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
      className={`${ui.variable} ${serif.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
