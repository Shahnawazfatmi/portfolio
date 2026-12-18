import AskAI from "@/components/AskAI";
import type { Metadata, Viewport } from "next";
import { Libre_Franklin, Playfair_Display, Source_Serif_4, UnifrakturMaguntia } from "next/font/google";
import { site } from "@/lib/content";
import "./globals.css";

const fraktur = UnifrakturMaguntia({ subsets: ["latin"], weight: "400", variable: "--font-fraktur", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["700", "800", "900"], style: ["normal", "italic"], variable: "--font-playfair", display: "swap" });
const body = Source_Serif_4({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-body", display: "swap" });
const franklin = Libre_Franklin({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-franklin", display: "swap" });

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
  themeColor: "#f3eee3",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "AI Engineer",
  image: site.portrait,
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Gurugram", addressRegion: "Haryana", addressCountry: "IN" },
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
    <html lang="en" suppressHydrationWarning className={`${fraktur.variable} ${playfair.variable} ${body.variable} ${franklin.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </head>
      <body>
        <a
          href="#main"
          className="absolute left-[-999px] top-2 z-[100] bg-ink px-4 py-2 font-sans text-sm text-paper focus:left-2"
        >
          Skip to content
        </a>
        {children}
        <AskAI />
      </body>
    </html>
  );
}
