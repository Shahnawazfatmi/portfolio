import type { Metadata } from "next";
import Experience from "@/components/Experience";
import Ext from "@/components/Ext";
import LayerRail from "@/components/LayerRail";
import { ACCENTS, LayerTag, ProjectLayer, SectionHead } from "@/components/Sections";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { depthIn, lab, lastDepth, projectLayers as L, projects, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Every project by Shahnawaz Akhtar Fatmee: a voice agent, a RAG assistant, agentic AI, Gignaati Workbench, the InfluPort startup, research and freelance work. Click any one to open it live.",
};

const D = (id: string) => depthIn(L, id);

function Index() {
  return (
    <section id="top" data-depth={0} className="flex min-h-[100svh] items-center pb-24 pt-32">
      <div className="shell grid items-end gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div className="flex flex-col gap-6">
          <LayerTag layers={L} depth={0} />
          <h1 className="display text-[clamp(2.4rem,5.4vw,4.2rem)]">Projects</h1>
          <p className="max-w-[48ch] text-lg leading-relaxed text-ink/65">
            AI systems in production, my startup, research and freelance work. Scroll to fly through them, or jump
            straight to one. Every live project opens when you click it.
          </p>
          <a href="/" className="text-sm text-muted hover:text-ink">
            ← Back to home
          </a>
        </div>

        <ol data-solid className="glass flex flex-col px-6 md:px-7">
          {projects.map((p, i) => (
            <li key={p.id} className={i ? "border-t border-line" : ""}>
              <a href={`#${p.id}`} className="group grid grid-cols-[2.2rem_minmax(0,1fr)_auto] items-center gap-3 py-4">
                <span className="font-mono text-xs text-muted">{String(p.depth).padStart(2, "0")}</span>
                <span className="flex min-w-0 flex-col">
                  <span className={`text-xs font-medium ${ACCENTS[p.accent].text}`}>{p.label}</span>
                  <span className="font-medium leading-snug text-ink/90 group-hover:text-ink sm:truncate">{p.short}</span>
                </span>
                <span className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-ink" aria-hidden="true">
                  ↓
                </span>
              </a>
            </li>
          ))}
          <li className="border-t border-line">
            <a href="#lab" className="group grid grid-cols-[2.2rem_minmax(0,1fr)_auto] items-center gap-3 py-4">
              <span className="font-mono text-xs text-muted">{String(D("lab")).padStart(2, "0")}</span>
              <span className="flex min-w-0 flex-col">
                <span className="text-xs font-medium text-signal">Research &amp; ML</span>
                <span className="font-medium leading-snug text-ink/90 group-hover:text-ink sm:truncate">BERT, kidney disease, recommender, GB10</span>
              </span>
              <span className="text-muted group-hover:text-ink" aria-hidden="true">
                ↓
              </span>
            </a>
          </li>
        </ol>
      </div>
    </section>
  );
}

function Lab() {
  return (
    <section id="lab" data-depth={D("lab")} className="py-32 md:py-44">
      <div className="shell">
        <div className="reveal">
          <SectionHead
            layers={L}
            depth={D("lab")}
            title="Research & applied ML"
            intro="Models I've trained and the infrastructure work behind the agents."
          />
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {lab.map((l) => (
            <article key={l.id} data-solid className="glass reveal flex flex-col gap-4 p-7">
              <div className="flex items-baseline justify-between gap-4">
                <p className="label">{l.tag}</p>
                <p className="text-sm text-signal">
                  {l.stat.v} <span className="text-muted">· {l.stat.k}</span>
                </p>
              </div>
              <h3 className="text-lg font-semibold leading-snug">{l.title}</h3>
              <p className="leading-relaxed text-ink/65">{l.body}</p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="text-sm text-muted">{l.tags.join(" · ")}</p>
                {l.link && (
                  <Ext href={l.link.href} className="text-sm font-medium text-signal hover:underline">
                    {l.link.label}
                  </Ext>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Hire() {
  return (
    <section id="hire" data-depth={D("hire")} className="flex min-h-[80svh] items-center py-32">
      <div className="shell reveal flex flex-col items-start gap-6">
        <LayerTag layers={L} depth={D("hire")} />
        <h2 className="display max-w-[16ch] text-[clamp(2.2rem,4.6vw,3.6rem)]">Hiring for an AI role?</h2>
        <p className="max-w-[52ch] text-lg leading-relaxed text-ink/65">
          I&apos;m open to full-time roles as an AI engineer, agentic AI developer, AI automation engineer or full-stack
          AI engineer. I reply within one working day.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <a href="/#contact" className="btn btn-signal">
            Get in touch <span aria-hidden="true">→</span>
          </a>
          <a href={site.resume} download className="btn btn-line">
            Download résumé
          </a>
        </div>
      </div>
    </section>
  );
}

export default function ProjectsPage() {
  return (
    <>
      <SiteHeader layers={L} />
      <LayerRail layers={L} />
      <Experience screens={projects} lastDepth={lastDepth(L)}>
        <main id="main">
          <Index />
          {projects.map((p) => (
            <ProjectLayer key={p.id} p={p} layers={L} />
          ))}
          <Lab />
          <Hire />
        </main>
        <SiteFooter />
      </Experience>
    </>
  );
}
