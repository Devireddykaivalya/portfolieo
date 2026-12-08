"use client";

import { portfolioData } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/MotionPrimitives";

export function AboutSection() {
  const { about } = portfolioData;

  return (
    <section
      id="about"
      className="border-y border-[#E6E5DF] bg-[#EFEEE9] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title={about.headline}
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Short, well-spaced narrative */}
          <Reveal className="rounded-xl border border-[#E6E5DF] bg-white p-7 sm:p-9 lg:col-span-6">
            <div className="space-y-4 text-base leading-relaxed text-[#738091]">
              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={index === 0 ? "font-medium text-[#252B32]" : ""}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          {/* Supporting highlights */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {about.highlights.map((item, idx) => (
              <Reveal
                key={item.title}
                delay={idx * 0.05}
                className="rounded-xl border border-[#E6E5DF] bg-white p-6 transition-colors duration-200 hover:border-[#527C70]/60"
              >
                <span className="inline-block h-1.5 w-6 rounded-full bg-[#527C70]" />
                <h3 className="mt-3.5 text-base font-bold text-[#252B32]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#738091]">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
