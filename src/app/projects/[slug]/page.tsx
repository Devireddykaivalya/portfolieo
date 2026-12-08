import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { GitHubIcon } from "@/components/BrandIcons";
import { ProjectThumbnail } from "@/components/ProjectThumbnail";
import { portfolioData } from "@/data/portfolio";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return portfolioData.projects.map((project) => ({
    slug: project.id,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolioData.projects.find((p) => p.id === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.tagline,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = portfolioData.projects.find((p) => p.id === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F6F2]">
      <Navbar />

      <main className="flex-1 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#738091] transition-colors hover:text-[#527C70]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Projects
          </Link>

          <div className="mt-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#527C70]">
                {project.category} • {project.year}
              </span>
              {project.badge ? (
                <span className="rounded-md bg-[#DCE7E1] px-2.5 py-0.5 text-xs font-semibold text-[#527C70]">
                  {project.badge}
                </span>
              ) : null}
            </div>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#252B32] sm:text-4xl">
              {project.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#738091] sm:text-lg">
              {project.tagline}
            </p>
          </div>

          <div className="mt-8">
            <ProjectThumbnail project={project} />
          </div>

          <div className="mt-10 grid gap-8">
            <section className="rounded-xl border border-[#E6E5DF] bg-white p-6 sm:p-8">
              <h2 className="text-lg font-bold text-[#252B32]">Overview</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#738091] sm:text-base">
                {project.description}
              </p>

              <h2 className="mt-7 text-lg font-bold text-[#252B32]">
                My Contribution
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#738091] sm:text-base">
                {project.contribution}
              </p>

              <h2 className="mt-7 text-lg font-bold text-[#252B32]">
                Key Features
              </h2>
              <ul className="mt-3 space-y-2.5">
                {project.keyFeatures.map((feature, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#252B32]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#527C70]"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <h2 className="mt-7 text-lg font-bold text-[#252B32]">
                Technologies Used
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#E6E5DF] bg-[#F7F6F2] px-3 py-1.5 text-xs font-medium text-[#252B32]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-[#E6E5DF] pt-6">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#527C70] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#43665C]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  View on GitHub
                </a>
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#E6E5DF] bg-[#F7F6F2] px-5 py-2.5 text-xs font-semibold text-[#252B32] transition-colors hover:border-[#527C70]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                ) : null}
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
