"use client";

import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { portfolioData } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/MotionPrimitives";
import { ProjectThumbnail } from "@/components/ProjectThumbnail";

export function ProjectsSection() {
  return (
    <section id="projects" className="bg-[#F7F6F2] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Selected Projects"
          title="Applied Engineering & Academic Systems"
          description="Projects drawn directly from my portfolio and resume—spanning machine learning, computer vision, database architecture, and web development."
        />

        <div className="grid gap-7 md:grid-cols-2">
          {portfolioData.projects.map((project, idx) => (
            <Reveal
              key={project.id}
              delay={idx * 0.05}
              className="group flex flex-col justify-between rounded-xl border border-[#E6E5DF] bg-white p-6 transition-colors duration-200 hover:border-[#527C70]/60"
            >
              <div>
                <ProjectThumbnail project={project} />

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#527C70]">
                    {project.category}
                  </span>
                  {project.badge ? (
                    <span className="rounded-md bg-[#DCE7E1] px-2.5 py-0.5 text-[11px] font-semibold text-[#527C70]">
                      {project.badge}
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-2.5 text-xl font-bold text-[#252B32]">
                  {project.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#738091]">
                  {project.description}
                </p>

                {/* Key features */}
                <div className="mt-4 border-t border-[#E6E5DF] pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#252B32]">
                    Key Features
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {project.keyFeatures.slice(0, 2).map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#738091]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#527C70]"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Contribution */}
                <p className="mt-3 text-xs leading-relaxed text-[#738091]">
                  <span className="font-semibold text-[#252B32]">
                    My Contribution:{" "}
                  </span>
                  {project.contribution}
                </p>

                {/* Technologies */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#E6E5DF] bg-[#F7F6F2] px-2.5 py-1 text-[11px] font-medium text-[#252B32]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E6E5DF] pt-5">
                <Link
                  href={`/projects/${project.id}`}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#527C70] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#43665C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#527C70]"
                >
                  View Project
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E6E5DF] bg-[#F7F6F2] px-4 py-2.5 text-xs font-semibold text-[#252B32] transition-colors hover:border-[#527C70] hover:text-[#527C70]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  GitHub
                </a>

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E6E5DF] bg-white px-4 py-2.5 text-xs font-semibold text-[#252B32] transition-colors hover:border-[#527C70] hover:text-[#527C70]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo
                  </a>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
