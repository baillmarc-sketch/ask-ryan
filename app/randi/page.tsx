import type { Metadata, Viewport } from "next";
import SiteShell from "@/components/SiteShell";

// Randi mode: same site, cow print and red. She never answers the question.
// Copy lives in lib/personas.ts, stories in lib/randi.ts, look in globals.css.

const title = "Have you asked Randi?";
const blurb = "She\u2019ll get to the bottom of it. Right after this story.";

export const metadata: Metadata = {
  title: { absolute: title },
  description:
    "Ask Randi anything. She\u2019s already in the middle of a story about singing, the biscuit lady, or somebody at work.",
  alternates: { canonical: "/randi" },
  openGraph: {
    title,
    description: blurb,
    url: "/randi",
    siteName: "Ask Randi",
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description: blurb },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RandiPage() {
  return <SiteShell persona="randi" />;
}
