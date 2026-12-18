import type { Metadata } from "next";
import Ext from "@/components/Ext";
import { InkIn, SectionBar } from "@/components/Paper";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { lab, projects, site, type Project } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Every project by Shahnawaz Akhtar Fatmee: a voice agent, a RAG assistant, agentic AI, Gignaati Workbench, the InfluPort startup, research and freelance work. Click any one to open it live.",
};

function SectionFront() {
  return (
    <section id="top" className="page pb-20 pt-14 md:pb-28 md:pt-20">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <a href="/" className="link font-sans text-[0.82rem] font-semibold">
            ← Front page
          </a>
          <p className="kicker mt-8 text-red">Section B · Technology</p>
          <h1 className="headline mt-4 text-[clamp(2.7rem,6vw,4.8rem)]">
            <InkIn text="Six AI Projects, Built and Shipped" />
          </h1>
          <p className="deck mt-6 text-[1.2rem]">Click any picture to open the project live.</p>
        </div>

        <nav aria-labelledby="in-section" className="lg:col-span-5 lg:col-start-8 lg:pt-14">
          <h2 id="in-section" className="kicker border-b-[3px] border-ink pb-2">
            In this section
          </h2>
          <ol className="flex flex-col">
            {[...projects.map((p) => ({ href: `#${p.id}`, title: p.short })), { href: "#lab", title: "Research briefs" }].map((r, i) => (
              <li key={r.href} className="border-b border-hair">
                <a href={r.href} className="group flex items-baseline gap-4 py-3.5">
                  <span className="label w-7 shrink-0 !text-[0.7rem]">B{i + 1}</span>
                  <span className="head flex-1 text-[1.08rem] leading-snug transition-colors group-hover:text-red">{r.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}

function Story({ p, n }: { p: Project; n: number }) {
  const flip = n % 2 === 1;
  return (
    <article id={p.id} aria-labelledby={`${p.id}-title`} className="page py-20 md:py-28">
      <div className="section-bar reveal">
        <p className="kicker !text-[0.8rem]">
          B{n + 1} · {p.label}
        </p>
        <p className="label !text-[0.7rem]">{p.badge}</p>
      </div>

      <div className="mt-12 grid items-center gap-12 md:mt-16 lg:grid-cols-12 lg:gap-16">
        <div className={`reveal lg:col-span-5 ${flip ? "lg:order-2 lg:col-start-8" : ""}`}>
          <h2 id={`${p.id}-title`} className="headline text-[clamp(1.9rem,3.4vw,2.7rem)]">
            {p.title}
          </h2>
          <p className="deck mt-5 text-[1.1rem]">{p.summary}</p>

          <dl className="mt-8 grid grid-cols-3 border-t border-ink">
            {p.metrics.map((m, i) => (
              <div key={m.k} className={`flex flex-col gap-1 pt-4 ${i > 0 ? "border-l border-hair pl-4" : ""}`}>
                <dd className="headline order-1 text-[clamp(1.35rem,2.2vw,1.75rem)] tabular-nums">{m.v}</dd>
                <dt className="order-2 font-sans text-[0.74rem] leading-snug text-muted">{m.k}</dt>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Ext href={p.url} className="btn btn-ink">
              {p.cta}
            </Ext>
            {p.links.map((l) => (
              <Ext key={l.href} href={l.href} className="btn btn-line">
                {l.label}
              </Ext>
            ))}
          </div>
          {p.note && <p className="caption mt-3">{p.note}</p>}

          <details className="group mt-8 border-t border-hair pt-4">
            <summary className="flex min-h-10 cursor-pointer items-center justify-between font-sans text-[0.8rem] font-bold uppercase tracking-[0.12em]">
              How it&apos;s built
              <span className="text-lg font-normal transition-transform group-open:rotate-45" aria-hidden="true">
                +
              </span>
            </summary>
            <div className="flex flex-col gap-4 pt-3">
              <p className="font-mono text-[0.78rem] leading-relaxed text-ink-2">{p.flow.join("  →  ")}</p>
              <ul className="flex flex-col gap-2.5 text-[0.96rem] leading-relaxed text-ink-2">
                {p.built.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-[0.6em] size-1.5 shrink-0 bg-ink" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <p className="caption">
                <b>{p.tagsLabel}:</b> {p.tags.join(" · ")}
              </p>
            </div>
          </details>
        </div>

        <figure className={`reveal lg:col-span-7 ${flip ? "lg:order-1 lg:col-start-1 lg:row-start-1" : "lg:col-start-6"}`}>
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="halftone colour-on-hover group block border border-ink"
            aria-label={`${p.cta} (opens in a new tab)`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.shot.src} alt={p.shot.alt} width={1440} height={900} loading="lazy" className="aspect-[16/10] object-cover object-top" />
            <span className="kicker absolute bottom-3 right-3 z-10 bg-ink px-3 py-1.5 text-paper transition-colors group-hover:bg-red">Open live ↗</span>
          </a>
          <figcaption className="caption mt-3">{p.kind}</figcaption>
        </figure>
      </div>
    </article>
  );
}

function Briefs() {
  return (
    <section id="lab" className="page py-20 md:py-28">
      <SectionBar label={`B${projects.length + 1} · Research briefs`} note="Models and infrastructure" />
      <h2 className="headline reveal mt-12 text-[clamp(1.9rem,3.6vw,2.9rem)] md:mt-16">Research &amp; applied ML</h2>
      <div className="mt-12 grid gap-y-10 md:grid-cols-2 lg:grid-cols-4">
        {lab.map((l, i) => (
          <article key={l.id} className={`reveal flex flex-col gap-3 border-t border-ink pt-6 md:pr-8`}>
            <p className="kicker text-red">{l.tag}</p>
            <h3 className="head text-[1.22rem]">{l.title}</h3>
            <p className="text-[0.98rem] leading-relaxed text-ink-2">{l.body}</p>
            <p className="mt-auto flex items-baseline justify-between gap-3 pt-2 font-sans text-[0.8rem]">
              <span>
                <b className="headline text-[1.1rem]">{l.stat.v}</b> <span className="text-muted">{l.stat.k}</span>
              </span>
              {l.link && (
                <Ext href={l.link.href} className="link shrink-0 font-semibold">
                  {l.link.label}
                </Ext>
              )}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Hire() {
  return (
    <section id="hire" className="page py-24 md:py-32">
      <div className="reveal mx-auto flex max-w-[760px] flex-col items-center gap-6 border-y-[3px] border-double border-ink px-6 py-14 text-center">
        <p className="kicker text-red">Position wanted</p>
        <h2 className="headline text-[clamp(2.2rem,5vw,3.6rem)]">Let&apos;s build your next AI system.</h2>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <a href="/#contact" className="btn btn-ink">
            Get in touch
          </a>
          <a href={site.resume} download className="btn btn-line">
            Résumé
          </a>
        </div>
      </div>
    </section>
  );
}

export default function ProjectsPage() {
  return (
    <>
      <SiteHeader section="Section B: Technology" />
      <main id="main">
        <SectionFront />
        {projects.map((p, i) => (
          <Story key={p.id} p={p} n={i} />
        ))}
        <Briefs />
        <Hire />
      </main>
      <SiteFooter />
    </>
  );
}
