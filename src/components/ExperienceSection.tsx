"use client";

import { Calendar, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/MotionPrimitives";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-y border-[#E6E5DF] bg-[#EFEEE9] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience & Internships"
          title="Practical Engineering Experience"
          description="Hands-on contributions across relational database design, data auditing, and full-stack web workflows."
        />

        <div className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-3 before:w-px before:bg-[#D5D3CA] md:before:left-4">
          {portfolioData.experiences.map((exp, idx) => (
            <Reveal
              key={exp.id}
              delay={idx * 0.06}
              className="relative pl-9 md:pl-12"
            >
              {/* Subtle timeline dot */}
              <span
                aria-hidden="true"
                className="absolute top-7 left-1.5 flex h-3 w-3 rounded-full border-2 border-[#527C70] bg-[#EFEEE9] md:left-2.5"
              />

              <article className="rounded-xl border border-[#E6E5DF] bg-white p-6 transition-colors duration-200 hover:border-[#527C70]/50 sm:p-8">
                <div className="flex flex-col justify-between gap-4 border-b border-[#E6E5DF] pb-5 sm:flex-row sm:items-start">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#527C70]">
                      {exp.organization}
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-[#252B32]">
                      {exp.role}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#738091]">
                      {exp.summary}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-col gap-1.5 text-xs font-medium text-[#738091] sm:items-end">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-[#F7F6F2] px-3 py-1 text-[#252B32]">
                      <Calendar className="h-3.5 w-3.5 text-[#527C70]" />
                      {exp.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-1">
                      <MapPin className="h-3.5 w-3.5 text-[#527C70]" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {exp.responsibilities.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#252B32]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#527C70]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 rounded-lg border border-[#DCE7E1] bg-[#DCE7E1]/35 px-4 py-3 text-xs leading-relaxed text-[#252B32]">
                  <span className="font-semibold text-[#527C70]">
                    Key Contribution:{" "}
                  </span>
                  {exp.contributionHighlight}
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#E6E5DF] bg-[#F7F6F2] px-2.5 py-1 text-xs font-medium text-[#738091]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
