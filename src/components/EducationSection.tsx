"use client";

import { GraduationCap, Award, Calendar } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/MotionPrimitives";

export function EducationSection() {
  const { education, certifications } = portfolioData;

  return (
    <section
      id="education"
      className="border-y border-[#E6E5DF] bg-[#EFEEE9] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education & Certifications"
          title="Academic Background & Credentials"
          description="Formal computer science education paired with verified Oracle AI vector search certification."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Education block */}
          <div className="space-y-6 lg:col-span-7">
            {education.map((edu, idx) => (
              <Reveal
                key={edu.id}
                delay={idx * 0.05}
                className="h-full rounded-xl border border-[#E6E5DF] bg-white p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#DCE7E1] text-[#527C70]">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <span className="rounded-md bg-[#DCE7E1] px-3 py-1 text-xs font-semibold text-[#527C70]">
                    {edu.score}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#252B32]">
                  {edu.degree} — {edu.branch}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#527C70]">
                  {edu.institution}, {edu.location}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[#738091]">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#527C70]" />
                    {edu.period}
                  </span>
                  <span>Graduation Year: {edu.graduationYear}</span>
                </div>

                <ul className="mt-5 space-y-2 border-t border-[#E6E5DF] pt-5">
                  {edu.highlights.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#738091]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#527C70]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          {/* Separate Certifications block */}
          <div className="space-y-4 lg:col-span-5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#738091]">
              Certifications
            </h3>
            {certifications.map((cert, idx) => (
              <Reveal
                key={cert.id}
                delay={0.05 + idx * 0.05}
                className="rounded-xl border border-[#E6E5DF] bg-white p-6 transition-colors duration-200 hover:border-[#527C70]/60"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#DCE7E1] text-[#527C70]">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#527C70]">
                      {cert.issuer}
                    </p>
                    <h4 className="mt-1 text-base font-bold text-[#252B32]">
                      {cert.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#738091]">
                      {cert.credentialNote}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
