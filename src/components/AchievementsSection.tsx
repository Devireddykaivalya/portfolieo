"use client";

import { Trophy } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/MotionPrimitives";

export function AchievementsSection() {
  return (
    <section id="achievements" className="bg-[#F7F6F2] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Achievements"
          title="Recognition & Academic Honors"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {portfolioData.achievements.map((achievement, idx) => (
            <Reveal
              key={achievement.id}
              delay={idx * 0.05}
              className="rounded-xl border border-[#E6E5DF] bg-white p-6 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#DCE7E1] text-[#527C70]">
                  <Trophy className="h-5 w-5" />
                </div>
                <span className="rounded-md bg-[#F7F6F2] px-2.5 py-1 text-xs font-semibold text-[#738091]">
                  {achievement.year}
                </span>
              </div>

              <h3 className="mt-4 text-lg font-bold text-[#252B32]">
                {achievement.title}
              </h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#527C70]">
                {achievement.organization}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#738091]">
                {achievement.explanation}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
