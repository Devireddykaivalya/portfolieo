import type { Metadata, Viewport } from "next";
import { Inter, Manrope, Playfair_Display } from "next/font/google";
import { portfolioData } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://kaivalya-portfolio.vercel.app";

export const viewport: Viewport = {
  themeColor: "#F7F6F2",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${portfolioData.personal.fullName} | Software Developer`,
    template: `%s | ${portfolioData.personal.displayName}`,
  },
  description: portfolioData.personal.shortIntro,
  keywords: [
    "Devireddy Venkata Naga Kaivalya",
    "Kaivalya Devireddy",
    "Computer Science Engineer",
    "Software Developer",
    "MySQL",
    "Python",
    "React",
    "Next.js",
    "Oracle AI Vector Search Certified Professional",
  ],
  authors: [{ name: portfolioData.personal.fullName }],
  creator: portfolioData.personal.fullName,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: `${portfolioData.personal.displayName} Portfolio`,
    title: `${portfolioData.personal.fullName} | Software Developer`,
    description: portfolioData.personal.roleHeadline,
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolioData.personal.fullName} | Software Developer`,
    description: portfolioData.personal.roleHeadline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} ${playfair.variable}`}
    >
      <body className="min-h-screen bg-[#F7F6F2] font-sans text-[#252B32] antialiased">
        {children}
      </body>
    </html>
  );
}
