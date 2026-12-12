import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://cadence.samuelolubukun.com/",
      lastModified: "2026-12-12",
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
