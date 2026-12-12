import type { Metadata, Viewport } from "next";
import { Archivo, Martian_Mono, Onest } from "next/font/google";
import { site } from "@/lib/content";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
const onest = Onest({ subsets: ["latin"], variable: "--font-onest", display: "swap" });
const martian = Martian_Mono({ subsets: ["latin"], variable: "--font-martian", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "Shahnawaz Akhtar Fatmee | AI Engineer who ships voice agents, RAG and agentic AI",
    template: "%s | Shahnawaz Akhtar Fatmee",
  },
  description:
    "AI engineer, full-stack AI developer and founder of InfluPort, open to full-time AI engineering roles and freelance projects. I design, build, evaluate and deploy AI agents, RAG assistants and voice AI. Click any project to open it live.",
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    title: "Shahnawaz Akhtar Fatmee | AI Engineer & Founder of InfluPort",
    description: "AI agents, RAG assistants and voice AI, shipped to production and measured. Open to AI engineering roles and freelance projects.",
  },
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#05070a",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "AI Engineer",
  image: site.portrait,
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Lucknow", addressCountry: "IN" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Integral University", address: "Lucknow, India" },
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "degree",
    name: "Bachelor of Technology in Computer Science and Engineering (First Division)",
  },
  worksFor: [
    { "@type": "Organization", name: "InfluPort", url: site.influport },
    { "@type": "Organization", name: "Swaran Soft Support Solutions Pvt. Ltd." },
  ],
  knowsAbout: ["AI agents", "Multi-agent systems", "AI system design", "Retrieval-augmented generation", "Voice AI agents", "LLM evaluation", "Full-stack development", "FastAPI", "Next.js", "PyTorch"],
  sameAs: [site.linkedin, site.github, site.huggingface],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${onest.variable} ${martian.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </head>
      <body>
        <a
          href="#main"
          className="absolute left-[-999px] top-2 z-[100] rounded-md bg-ink px-3 py-2 text-bg focus:left-2"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
