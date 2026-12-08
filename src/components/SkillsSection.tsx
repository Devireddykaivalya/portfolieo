"use client";

import { Code2, Globe, Database, Cpu, Wrench } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/MotionPrimitives";

const categoryIcons: Record<string, typeof Code2> = {
  programming: Code2,
  "web-development": Globe,
  database: Database,
  "ai-ml": Cpu,
  tools: Wrench,
};

export function SkillsSection() {
  return (
    <section id="skills" className="bg-[#F7F6F2] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools, Languages & Core Foundations"
          description="Technical competencies drawn directly from academic training, database engineering, and project work."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {portfolioData.skillCategories.map((category, idx) => {
            const Icon = categoryIcons[category.id] ?? Code2;

            return (
              <Reveal
                key={category.id}
                delay={idx * 0.04}
                className="flex flex-col rounded-xl border border-[#E6E5DF] bg-white p-6 transition-colors duration-200 hover:border-[#527C70]/60"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#DCE7E1] text-[#527C70]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#252B32]">
                      {category.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#738091]">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-[#E6E5DF] bg-[#F7F6F2] px-3 py-1.5 text-xs font-medium text-[#252B32] transition-colors hover:border-[#527C70]/40 hover:bg-[#DCE7E1]/50"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
