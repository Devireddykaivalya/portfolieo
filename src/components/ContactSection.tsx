"use client";

import { useState, type FormEvent } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { portfolioData } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/MotionPrimitives";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
};

const initialForm: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

export function ContactSection() {
  const { personal } = portfolioData;
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      next.subject = "Please enter a subject (at least 3 characters).";
    }
    if (form.message.trim().length < 10) {
      next.message = "Please enter a message of at least 10 characters.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback("");

    if (!validate()) return;

    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setStatus("error");
        setFeedback(
          payload.error ||
            "Unable to send message right now. Please contact me directly via email."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        payload.message || "Thank you! Your message has been sent."
      );
      setForm(initialForm);
      setErrors({});
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while sending your message. Please reach out via email directly."
      );
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-[#E6E5DF] bg-[#EFEEE9] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Build Something Meaningful Together."
          description="Open to software development, data engineering, and technology consulting roles. Reach out directly or send a message below."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact details */}
          <Reveal className="flex flex-col justify-between rounded-xl border border-[#E6E5DF] bg-white p-7 lg:col-span-5">
            <div>
              <h3 className="text-lg font-bold text-[#252B32]">
                Direct Contact
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#738091]">
                Feel free to reach out for full-time opportunities, internships,
                or engineering collaborations.
              </p>

              <div className="mt-6 space-y-3.5">
                <div className="flex items-center justify-between gap-3 rounded-lg border border-[#E6E5DF] bg-[#F7F6F2] p-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#DCE7E1] text-[#527C70]">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-[#738091]">
                        Email
                      </p>
                      <a
                        href={personal.socials.email}
                        className="block truncate text-sm font-semibold text-[#252B32] hover:text-[#527C70]"
                      >
                        {personal.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#E6E5DF] bg-white text-[#738091] transition-colors hover:border-[#527C70] hover:text-[#527C70]"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-[#527C70]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 rounded-lg border border-[#E6E5DF] bg-[#F7F6F2] p-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#DCE7E1] text-[#527C70]">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-[#738091]">
                      Phone
                    </p>
                    <a
                      href={`tel:${personal.phone.replace(/\s+/g, "")}`}
                      className="text-sm font-semibold text-[#252B32] hover:text-[#527C70]"
                    >
                      {personal.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-lg border border-[#E6E5DF] bg-[#F7F6F2] p-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#DCE7E1] text-[#527C70]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-[#738091]">
                      Location
                    </p>
                    <p className="text-sm font-semibold text-[#252B32]">
                      {personal.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7 flex items-center gap-3 border-t border-[#E6E5DF] pt-5">
              <a
                href={personal.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#E6E5DF] bg-[#F7F6F2] px-4 py-2.5 text-xs font-semibold text-[#252B32] transition-colors hover:border-[#527C70] hover:text-[#527C70]"
              >
                <LinkedInIcon className="h-4 w-4 text-[#527C70]" />
                LinkedIn
              </a>
              <a
                href={personal.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#E6E5DF] bg-[#F7F6F2] px-4 py-2.5 text-xs font-semibold text-[#252B32] transition-colors hover:border-[#527C70] hover:text-[#527C70]"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub
              </a>
            </div>
          </Reveal>

          {/* Contact form */}
          <Reveal
            delay={0.05}
            className="rounded-xl border border-[#E6E5DF] bg-white p-7 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Honeypot */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, website: e.target.value }))
                  }
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#252B32]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your full name"
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    aria-invalid={Boolean(errors.name)}
                    className="mt-2 w-full rounded-lg border border-[#E6E5DF] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#252B32] placeholder:text-[#738091]/70 focus:border-[#527C70] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DCE7E1]"
                  />
                  {errors.name ? (
                    <p className="mt-1.5 text-xs text-red-700">{errors.name}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#252B32]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    aria-invalid={Boolean(errors.email)}
                    className="mt-2 w-full rounded-lg border border-[#E6E5DF] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#252B32] placeholder:text-[#738091]/70 focus:border-[#527C70] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DCE7E1]"
                  />
                  {errors.email ? (
                    <p className="mt-1.5 text-xs text-red-700">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#252B32]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Role Opportunity / Collaboration"
                  value={form.subject}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, subject: e.target.value }))
                  }
                  aria-invalid={Boolean(errors.subject)}
                  className="mt-2 w-full rounded-lg border border-[#E6E5DF] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#252B32] placeholder:text-[#738091]/70 focus:border-[#527C70] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DCE7E1]"
                />
                {errors.subject ? (
                  <p className="mt-1.5 text-xs text-red-700">
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#252B32]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Share details about the opportunity or project..."
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  aria-invalid={Boolean(errors.message)}
                  className="mt-2 w-full resize-none rounded-lg border border-[#E6E5DF] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#252B32] placeholder:text-[#738091]/70 focus:border-[#527C70] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DCE7E1]"
                />
                {errors.message ? (
                  <p className="mt-1.5 text-xs text-red-700">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              {status === "success" && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-lg border border-[#527C70]/30 bg-[#DCE7E1]/60 p-3.5 text-sm text-[#252B32]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#527C70]" />
                  <span>{feedback}</span>
                </div>
              )}

              {status === "error" && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3.5 text-sm text-red-800"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  <div className="space-y-1">
                    <p>{feedback}</p>
                    <a
                      href={`${personal.socials.email}?subject=${encodeURIComponent(
                        form.subject || "Portfolio Inquiry"
                      )}`}
                      className="inline-block font-semibold underline underline-offset-2"
                    >
                      Send via email client instead
                    </a>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#527C70] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#43665C] disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#527C70] focus-visible:ring-offset-2"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending Message...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
