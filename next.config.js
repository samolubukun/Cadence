const marketingOnly = process.env.CADENCE_MARKETING_ONLY === "true";

/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  turbopack: {
    root: __dirname,
  },
  images: {
    unoptimized: marketingOnly,
  },
};

if (marketingOnly) {
  // Vercel static marketing build only (no middleware/API/product routes).
  // The prebuild script removes server routes; this excludes source snapshots from tracing.
  nextConfig.outputFileTracingExcludes = {
    "/**/*": [
      "./src/full-app/**/*",
      "./src/marketing/**/*",
      "./convex/**/*",
      "./modal/**/*",
      "./chatterbox/**/*",
      "./transcription-api/**/*",
      "./public/audio/**/*",
      "./public/landing-video.mp4",
    ],
  };
} else {
  // Normal full self-hosted app.
  nextConfig.experimental = {
    proxyClientMaxBodySize: "20mb",
  };
  nextConfig.logging = {
    fetches: { fullUrl: false },
  };
}

module.exports = nextConfig;
