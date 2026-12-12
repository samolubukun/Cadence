const fs = require("fs");
const path = require("path");

// Normal full app by default. Only go marketing-only when explicitly enabled.
const marketingOnly = process.env.CADENCE_MARKETING_ONLY === "true";
const root = path.join(__dirname, "..");
const src = (p) => path.join(root, "src", p);
const rm = (p) => fs.rmSync(p, { recursive: true, force: true });
const mkdir = (p) => fs.mkdirSync(p, { recursive: true });
const exists = (p) => fs.existsSync(p);
const copy = (from, to) => {
  mkdir(path.dirname(to));
  fs.cpSync(from, to, { recursive: true, force: true });
};

const landingDir = src("features/landing/components");
const landingFiles = exists(landingDir)
  ? fs.readdirSync(landingDir).filter((f) => f.endsWith(".tsx"))
  : [];

if (!marketingOnly) {
  console.log("[cadence] CADENCE_MARKETING_ONLY is not 'true' (normal full app build)");
  process.exit(0);
}

// Marketing-only static build for Vercel.
// Remove server/middleware/product routes so Next emits a static marketing site only.
rm(src("middleware.ts"));
rm(src("app/api"));
rm(src("app/(dashboard)"));
rm(src("app/sign-in"));
rm(src("app/sign-up"));
rm(src("app/org-selection"));
rm(src("app/robots.ts"));
rm(src("app/sitemap.ts"));
rm(src("app/not-found.tsx"));
rm(path.join(root, "next.config.ts"));

copy(src("marketing/layout.tsx"), src("app/layout.tsx"));
copy(src("marketing/page.tsx"), src("app/page.tsx"));
copy(src("marketing/robots.ts"), src("app/robots.ts"));
copy(src("marketing/sitemap.ts"), src("app/sitemap.ts"));
copy(src("marketing/not-found.tsx"), src("app/not-found.tsx"));

// Marketing copy for landing components (CTAs -> GitHub/self-host)
for (const f of landingFiles) {
  const from = path.join(src("marketing/components"), f);
  if (exists(from)) copy(from, path.join(landingDir, f));
}

console.log("[cadence] CADENCE_MARKETING_ONLY=true (static marketing build)");
