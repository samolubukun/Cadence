import type { Metadata } from "next";
import { LandingView } from "@/features/landing/views/landing-view";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Cadence - Open Platform for Voice, Music & Media",
  description:
    "Studio-grade neural voice synthesis, multi-track music production, stem isolation, and visual media creation powered by open foundation models. Open source and self-hostable.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Cadence - Open Platform for Voice, Music & Media",
    description:
      "Studio-grade neural voice synthesis, multi-track music production, stem isolation, and visual media creation on self-hosted GPU infrastructure.",
    type: "website",
    url: "/",
    images: [
      {
        url: "/xcadence-banner.png",
        width: 1200,
        height: 630,
        alt: "Cadence open-source platform preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cadence - Open Platform for Voice, Music & Media",
    description:
      "Open-source voice, music, and media creation platform. Self-host the full studio from GitHub.",
    images: ["/xcadence-banner.png"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Cadence",
  applicationCategory: "MultimediaApplication",
  operatingSystem: "Web, Linux, Windows, macOS (self-hosted)",
  description:
    "Open-source platform for voice synthesis, voice cloning, music generation, stem separation, transcription, and media workflows.",
  url: "https://cadence.samuelolubukun.com",
  sameAs: ["https://github.com/samolubukun/Cadence"],
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <LandingView />
    </>
  );
}
