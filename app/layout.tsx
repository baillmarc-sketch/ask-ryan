import type { Metadata, Viewport } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const ui = Inter({ subsets: ["latin"], variable: "--font-ui" });
const serif = Source_Serif_4({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const SITE = "https://www.haveyouaskedryan.com";
const title = "Have you asked Ryan?";
const description =
  "Bad advice, from a husband. Ask Ryan anything. He's a magic 8 ball with a beard, and he'll tell you to do whatever you were going to do anyway.";

// The share image (iMessage, Slack, etc.) is app/opengraph-image.png and the
// icons are app/favicon.ico, app/icon.svg and app/apple-icon.png. Next picks
// those files up by name and writes the tags itself.
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: title, template: "%s · Ask Ryan" },
  description,
  applicationName: "Ask Ryan",
  alternates: { canonical: "/" },
  appleWebApp: { title: "Ask Ryan", statusBarStyle: "black-translucent" },
  openGraph: {
    title,
    description: "The advice you shouldn't take.",
    url: SITE,
    siteName: "Ask Ryan",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: "The advice you shouldn't take.",
  },
};

export const viewport: Viewport = {
  themeColor: "#100909",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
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
