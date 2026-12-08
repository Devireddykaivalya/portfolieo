"use client";

import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { portfolioData } from "@/data/portfolio";

const footerLinks = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Education", href: "/#education" },
  { label: "Contact", href: "/#contact" },
];

export function Footer() {
  const { personal } = portfolioData;
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#E6E5DF] bg-[#F7F6F2] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-base font-bold text-[#252B32]">
              {personal.fullName}
            </p>
            <p className="mt-1 text-sm text-[#738091]">{personal.tagline}</p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-[#738091]"
          >
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-[#527C70]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#E6E5DF] pt-6 sm:flex-row">
          <p className="text-xs text-[#738091]">
            © {currentYear} {personal.displayName}. All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            <a
              href={personal.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E5DF] bg-white text-[#738091] transition-colors hover:border-[#527C70] hover:text-[#527C70]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={personal.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E5DF] bg-white text-[#738091] transition-colors hover:border-[#527C70] hover:text-[#252B32]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={personal.socials.email}
              aria-label="Email"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E5DF] bg-white text-[#738091] transition-colors hover:border-[#527C70] hover:text-[#527C70]"
            >
              <Mail className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-1 inline-flex items-center gap-1.5 rounded-lg border border-[#E6E5DF] bg-white px-3 py-1.5 text-xs font-medium text-[#252B32] transition-colors hover:border-[#527C70] hover:text-[#527C70]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
