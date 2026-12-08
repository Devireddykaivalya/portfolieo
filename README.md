# Devireddy Venkata Naga Kaivalya — Full Stack Developer Portfolio

A modern, responsive developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and **Resend**. Populated directly from Kaivalya's resume with centralized, easily editable data.

## Features

- **Dark-First SaaS Aesthetic** with electric blue & violet gradients, glassmorphism panels, and a persistent dark/light theme toggle.
- **Resume-Driven Sections**: Hero with downloadable PDF resume, About Me, filterable Technical Skills, Experience Timeline, Featured Projects with interactive Case Study overview modals, Education & Oracle Certification, and Contact Form.
- **Secure Contact API (`/api/contact`)**: Server-side validation, HTML escaping, honeypot anti-spam protection, and Resend email delivery via environment variables.
- **Production & SEO Ready**: Dynamic Open Graph image (`opengraph-image.tsx`), custom SVG favicon (`icon.svg`), custom 404 page (`not-found.tsx`), loading state (`loading.tsx`), and strict TypeScript + ESLint setup.

## Project Structure

```text
├── public/
│   └── Devireddy_Kaivalya_Resume.pdf   # Downloadable resume PDF
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts        # Resend contact endpoint
│   │   ├── globals.css                 # Theme tokens & utilities
│   │   ├── icon.svg                    # Custom favicon
│   │   ├── layout.tsx                  # Fonts, SEO metadata & ThemeProvider
│   │   ├── loading.tsx                 # Route loading state
│   │   ├── not-found.tsx               # Custom 404 page
│   │   ├── opengraph-image.tsx         # Dynamic OG social card
│   │   └── page.tsx                    # Main portfolio page
│   ├── components/                     # Modular UI sections & primitives
│   ├── data/
│   │   └── portfolio.ts                # Single source of truth for resume & links
│   └── types/
│       └── portfolio.ts                # TypeScript definitions
├── .env.example                        # Environment variable template
├── next.config.ts
└── package.json
```

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Copy `.env.example` to `.env.local` and fill in your keys:

   ```bash
   cp .env.example .env.local
   ```

   - `NEXT_PUBLIC_SITE_URL`: Your deployed portfolio URL
   - `RESEND_API_KEY`: API key from [Resend](https://resend.com)
   - `RESEND_FROM_EMAIL`: Verified sender address (e.g., `Portfolio <onboarding@resend.dev>`)
   - `CONTACT_TO_EMAIL`: Destination inbox (`dkaivalyareddy135@gmail.com`)

3. **Customize portfolio content**

   Edit `src/data/portfolio.ts` to update your GitHub URL, LinkedIn URL, live project URLs, skills, or experience entries.

4. **Run locally**

   ```bash
   npm run dev
   ```

5. **Build for production**

   ```bash
   npm run build
   npm run start
   ```

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Add the environment variables from `.env.example` under **Project Settings → Environment Variables**.
4. Click **Deploy**.
