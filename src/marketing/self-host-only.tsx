import type { Metadata } from "next";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Self-Hosted App | Cadence",
  description: "This route is available in the self-hosted Cadence app. Clone the repository to run the full studio locally.",
  robots: { index: false, follow: true },
};

export default function SelfHostOnlyPage() {
  return (
    <main className="min-h-screen bg-[#fafafa] text-[#1c1d1f] flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-xl rounded-2xl border border-[#e4e7ec] bg-white p-8 shadow-sm text-center">
        <div className="inline-flex items-center rounded-full border border-[#dbeafe] bg-[#eff6ff] px-3 py-1 text-xs font-medium text-[#266df0]">
          Self-hosted version
        </div>
        <h1 className="mt-5 text-3xl font-semibold tracking-tight">This route runs in the self-hosted app</h1>
        <p className="mt-3 text-sm leading-6 text-[#6f7988]">
          The public Cadence deployment is a static marketing site. To use the full studio (dashboard, generation,
          APIs, and auth), clone the repository and run it locally with your own infrastructure.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="https://github.com/samolubukun/Cadence"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-[10px] bg-[#181818] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#2a2a2a]"
          >
            View on GitHub
          </a>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-[10px] border border-[#e4e7ec] bg-white px-5 py-2.5 text-sm font-medium text-[#1c1d1f] hover:bg-[#f6f8fa]"
          >
            Back to landing page
          </a>
        </div>
      </div>
    </main>
  );
}
