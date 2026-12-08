import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#F7F6F2] px-4 text-center">
      <div className="max-w-md rounded-2xl border border-[#E6E5DF] bg-white p-8 sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#527C70]">
          404 — Page Not Found
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#252B32]">
          This page could not be found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#738091]">
          The link you followed may be outdated or moved. Return to the main
          portfolio to explore projects, skills, and experience.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#527C70] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#43665C]"
          >
            <Home className="h-4 w-4" />
            Back to Home
          </Link>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-lg border border-[#E6E5DF] bg-[#F7F6F2] px-4 py-2.5 text-sm font-medium text-[#252B32] transition-colors hover:border-[#527C70]"
          >
            <ArrowLeft className="h-4 w-4" />
            View Projects
          </Link>
        </div>
      </div>
    </main>
  );
}
