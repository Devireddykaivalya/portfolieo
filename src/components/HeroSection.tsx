"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { portfolioData } from "@/data/portfolio";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const { personal } = portfolioData;

  return (
    <section
      id="home"
      className="bg-[#F7F6F2] pt-16 pb-20 sm:pt-24 sm:pb-28"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Left editorial intro */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#527C70]">
            {personal.fullName}
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#252B32] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
            {personal.greeting}
          </h1>

          <p className="mt-3 font-serif text-xl italic text-[#527C70] sm:text-2xl">
            {personal.roleHeadline}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#738091] sm:text-[1.0625rem]">
            {personal.shortIntro}
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-[#527C70] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#43665C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#527C70] focus-visible:ring-offset-2"
            >
              View My Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href={personal.resumeUrl}
              download={personal.resumeFilename}
              className="inline-flex items-center gap-2 rounded-lg border border-[#E6E5DF] bg-white px-5 py-3 text-sm font-semibold text-[#252B32] transition-colors hover:border-[#527C70] hover:text-[#527C70] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#527C70]"
            >
              <Download className="h-4 w-4 text-[#527C70]" />
              Download Resume
            </a>

            <a
              href="#contact"
              className="inline-flex items-center rounded-lg px-4 py-3 text-sm font-semibold text-[#252B32] underline decoration-[#E6E5DF] underline-offset-4 transition-colors hover:text-[#527C70] hover:decoration-[#527C70]"
            >
              Contact Me
            </a>
          </div>

          {/* Social profiles */}
          <div className="mt-9 flex flex-wrap items-center gap-5 border-t border-[#E6E5DF] pt-6">
            <a
              href={personal.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#738091] transition-colors hover:text-[#527C70]"
            >
              <LinkedInIcon className="h-4 w-4 text-[#527C70]" />
              LinkedIn
            </a>
            <span aria-hidden="true" className="h-4 w-px bg-[#E6E5DF]" />
            <a
              href={personal.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#738091] transition-colors hover:text-[#527C70]"
            >
              <GitHubIcon className="h-4 w-4 text-[#252B32]" />
              GitHub
            </a>
            <span aria-hidden="true" className="h-4 w-px bg-[#E6E5DF]" />
            <span className="inline-flex items-center gap-1.5 text-sm text-[#738091]">
              <MapPin className="h-3.5 w-3.5 text-[#527C70]" />
              {personal.location}
            </span>
          </div>
        </motion.div>

        {/* Right editorial portrait / profile card */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="rounded-2xl border border-[#E6E5DF] bg-[#EFEEE9] p-3 sm:p-4">
            <div className="rounded-xl border border-[#E6E5DF] bg-white p-6 sm:p-8">
              {/* Clean monogram portrait header */}
              <div className="flex items-center gap-4 border-b border-[#E6E5DF] pb-6">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#DCE7E1] font-serif text-2xl font-bold text-[#527C70]">
                  {personal.initials}
                </div>
                <div>
                  <p className="text-base font-bold text-[#252B32]">
                    {personal.displayName}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#738091]">
                    B.E. Computer Science Engineering
                  </p>
                  <span className="mt-2 inline-block rounded-md bg-[#DCE7E1] px-2.5 py-0.5 text-[11px] font-semibold text-[#527C70]">
                    Class of 2026
                  </span>
                </div>
              </div>

              {/* Structured profile highlights */}
              <dl className="mt-6 space-y-4">
                {personal.profileHighlights.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-baseline justify-between gap-4 border-b border-[#E6E5DF]/70 pb-3 last:border-b-0 last:pb-0"
                  >
                    <dt className="text-xs font-medium uppercase tracking-wider text-[#738091]">
                      {item.label}
                    </dt>
                    <dd className="text-right text-sm font-semibold text-[#252B32]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-6 border-t border-[#E6E5DF] pt-5 font-serif text-sm italic leading-relaxed text-[#738091]">
                &ldquo;Focused on clean relational schemas, dependable code, and
                practical engineering.&rdquo;
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
