"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

const navLinks = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "about", label: "About", href: "/#about" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "education", label: "Education", href: "/#education" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navLinks.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "border-b border-[#E6E5DF] bg-[#F7F6F2]/92 backdrop-blur-md"
          : "border-b border-transparent bg-[#F7F6F2]/80 backdrop-blur-sm"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <Link
          href="/#home"
          className="group flex items-center gap-2.5 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#527C70]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#527C70] font-serif text-xs font-bold text-[#F7F6F2] transition-colors group-hover:bg-[#43665C]">
            {portfolioData.personal.initials}
          </span>
          <span className="text-sm font-semibold tracking-tight text-[#252B32] sm:text-base">
            {portfolioData.personal.displayName}
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 lg:flex">
          <ul className="flex items-center gap-1">
            {navLinks.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className={`relative rounded-md px-3 py-1.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#527C70] ${
                      isActive
                        ? "text-[#527C70]"
                        : "text-[#738091] hover:text-[#252B32]"
                    }`}
                  >
                    {item.label}
                    {isActive ? (
                      <span
                        aria-hidden="true"
                        className="absolute right-3 bottom-0 left-3 h-0.5 rounded-full bg-[#527C70]"
                      />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link
            href="/#contact"
            className="ml-4 inline-flex items-center rounded-lg bg-[#527C70] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#43665C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#527C70] focus-visible:ring-offset-2"
          >
            Let&apos;s Connect
          </Link>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/#contact"
            className="hidden rounded-lg bg-[#527C70] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#43665C] sm:inline-flex"
          >
            Let&apos;s Connect
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label="Toggle navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E6E5DF] bg-white text-[#252B32] transition-colors hover:border-[#527C70]"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-[#E6E5DF] bg-[#F7F6F2] lg:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {navLinks.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#DCE7E1]/60 text-[#527C70]"
                        : "text-[#252B32] hover:bg-[#EFEEE9]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-3 block rounded-lg bg-[#527C70] px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-[#43665C]"
              >
                Let&apos;s Connect
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
