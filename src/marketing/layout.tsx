import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ShowcaseProvider } from "@/components/providers/showcase-provider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://cadence.samuelolubukun.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Cadence - Open Platform for Voice, Music & Media",
    template: "%s | Cadence",
  },
  description:
    "Cadence is an open-source platform for studio-grade voice synthesis, voice cloning, music generation, stem separation, transcription, and media workflows. Self-host it on your own infrastructure.",
  applicationName: "Cadence",
  keywords: [
    "Cadence",
    "open source voice AI",
    "text to speech",
    "voice cloning",
    "speech to text",
    "music generation",
    "stem separation",
    "self-hosted AI audio",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Cadence - Open Platform for Voice, Music & Media",
    description:
      "Open-source voice, music, and media creation platform. Explore the project and self-host the full studio from GitHub.",
    url: siteUrl,
    siteName: "Cadence",
    type: "website",
    images: [
      {
        url: "/xcadence-banner.png",
        width: 1200,
        height: 630,
        alt: "Cadence open-source voice, music, and media platform",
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
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/cadence-logo-white.svg",
    shortcut: "/cadence-logo-white.svg",
    apple: "/cadence-logo-white.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
