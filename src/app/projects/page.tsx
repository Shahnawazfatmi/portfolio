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
    <section id="top" className="page pb-14 pt-8 md:pb-20">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <a href="/" className="link font-sans text-[0.82rem] font-semibold">
            ← Front page
          </a>
          <p className="kicker mt-6 text-red">Section B · Technology</p>
          <h1 className="headline mt-3 text-[clamp(2.6rem,6vw,4.8rem)]">
            <InkIn text="Six AI Projects, Built and Shipped" />
          </h1>
          <p className="deck mt-5 max-w-[52ch] text-[1.2rem]">
            AI systems in production, my startup, a freelance build and research. Every live project opens when you click
            its picture.
          </p>
          <p className="byline mt-5 border-y border-hair py-2">
            By <b>{site.name}</b> · AI Engineer
          </p>
        </div>

        <nav aria-labelledby="in-section" className="lg:col-span-5">
          <h2 id="in-section" className="kicker border-b-[3px] border-ink pb-2">
            In this section
          </h2>
          <ol className="flex flex-col">
            {projects.map((p, i) => (
              <li key={p.id} className="border-b border-hair">
                <a href={`#${p.id}`} className="group flex items-baseline gap-4 py-3">
                  <span className="label w-7 shrink-0 !text-[0.7rem]">B{i + 1}</span>
                  <span className="head flex-1 text-[1.08rem] leading-snug transition-colors group-hover:text-red">{p.short}</span>
                  <span className="label hidden shrink-0 !text-[0.68rem] sm:inline">{p.label}</span>
                </a>
              </li>
            ))}
            <li className="border-b border-hair">
              <a href="#lab" className="group flex items-baseline gap-4 py-3">
                <span className="label w-7 shrink-0 !text-[0.7rem]">B{projects.length + 1}</span>
                <span className="head flex-1 text-[1.08rem] leading-snug transition-colors group-hover:text-red">Research briefs</span>
                <span className="label hidden shrink-0 !text-[0.68rem] sm:inline">ML</span>
              </a>
            </li>
          </ol>
        </nav>
      </div>
    </section>
  );
}

function Story({ p, n }: { p: Project; n: number }) {
  const flip = n % 2 === 1;
  return (
    <article id={p.id} aria-labelledby={`${p.id}-title`} className="page py-14 md:py-20">
      <div className="section-bar reveal">
        <p className="kicker !text-[0.8rem]">
          B{n + 1} · {p.label}
        </p>
        <p className="label !text-[0.7rem]">{p.badge}</p>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className={`reveal lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
          <p className="kicker text-red">{p.kind}</p>
          <h2 id={`${p.id}-title`} className="headline mt-3 text-[clamp(1.9rem,3.6vw,2.9rem)]">
            {p.title}
          </h2>
          <p className="deck mt-4 text-[1.15rem]">{p.summary}</p>

          <figure className="mt-7">
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="halftone colour-on-hover group block border border-ink"
              aria-label={`${p.cta} (opens in a new tab)`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.shot.src} alt={p.shot.alt} width={1440} height={900} loading="lazy" className="aspect-[16/10] object-cover object-top" />
              <span className="kicker absolute bottom-3 right-3 z-10 bg-ink px-3 py-1.5 text-paper transition-colors group-hover:bg-red">
                Open live ↗
              </span>
            </a>
            <figcaption className="caption mt-2">
              <b>Pictured:</b> {p.shot.alt}. Click the picture to open it live.
            </figcaption>
          </figure>
        </div>

        <div className={`reveal flex flex-col gap-7 lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
          <section aria-label="By the numbers" className="box p-5">
            <h3 className="kicker border-b border-ink pb-2">By the numbers</h3>
            <dl className="grid grid-cols-3 gap-3 pt-4">
              {p.metrics.map((m) => (
                <div key={m.k} className="flex flex-col gap-1">
                  <dd className="headline order-1 text-[clamp(1.35rem,2.2vw,1.8rem)] tabular-nums">{m.v}</dd>
                  <dt className="order-2 font-sans text-[0.74rem] leading-snug text-muted">{m.k}</dt>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby={`${p.id}-how`}>
            <h3 id={`${p.id}-how`} className="kicker border-b border-ink pb-2">
              How it&apos;s built
            </h3>
            <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 py-3 font-mono text-[0.78rem] text-ink-2" aria-label="Pipeline">
              {p.flow.map((f, i) => (
                <li key={f} className="flex items-center gap-1.5">
                  {f}
                  {i < p.flow.length - 1 && (
                    <span className="text-red" aria-hidden="true">
                      →
                    </span>
                  )}
                </li>
              ))}
            </ol>
            <ul className="copy flex flex-col gap-3 border-t border-hair pt-3 !text-[0.98rem]">
              {p.built.map((b) => (
                <li key={b} className="flex gap-3">
                  <span className="mt-[0.6em] size-1.5 shrink-0 bg-ink" aria-hidden="true" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <p className="caption mt-4 border-t border-hair pt-3">
              <b>{p.tagsLabel}:</b> {p.tags.join(" · ")}
            </p>
          </section>

          <div className="flex flex-wrap items-center gap-3">
            <Ext href={p.url} className="btn btn-ink">
              {p.cta}
            </Ext>
            {p.links.map((l) => (
              <Ext key={l.href} href={l.href} className="btn btn-line">
                {l.label}
              </Ext>
            ))}
          </div>
          {p.note && <p className="caption -mt-3">{p.note}</p>}
        </div>
      </div>
    </article>
  );
}

function Briefs() {
  return (
    <section id="lab" className="page py-14 md:py-20">
      <SectionBar label={`B${projects.length + 1} · Research briefs`} note="Models trained, infrastructure built" />
      <h2 className="headline reveal mt-8 text-[clamp(1.9rem,3.6vw,2.9rem)]">Research &amp; applied ML</h2>
      <div className="mt-8 grid md:grid-cols-2 md:divide-x md:divide-hair lg:grid-cols-4">
        {lab.map((l, i) => (
          <article key={l.id} className={`reveal flex flex-col gap-3 border-t border-ink py-6 md:px-6 ${i === 0 ? "md:pl-0" : ""}`}>
            <p className="kicker text-red">{l.tag}</p>
            <h3 className="head text-[1.25rem]">{l.title}</h3>
            <p className="font-sans text-[0.82rem]">
              <b className="headline text-[1.15rem]">{l.stat.v}</b> <span className="text-muted">· {l.stat.k}</span>
            </p>
            <p className="copy !text-[0.96rem]">{l.body}</p>
            <div className="mt-auto flex flex-col gap-2 pt-1">
              <p className="caption">{l.tags.join(" · ")}</p>
              {l.link && (
                <Ext href={l.link.href} className="link w-fit font-sans text-[0.82rem] font-semibold">
                  {l.link.label}
                </Ext>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Hire() {
  return (
    <section id="hire" className="page py-16 md:py-24">
      <div className="reveal box mx-auto flex max-w-[820px] flex-col items-center gap-5 p-8 text-center md:p-12">
        <p className="kicker text-red">Classified · Position wanted</p>
        <h2 className="headline border-y-[3px] border-double border-ink py-4 text-[clamp(2.2rem,5vw,3.8rem)]">
          Let&apos;s build your next AI system.
        </h2>
        <p className="deck max-w-[52ch] text-[1.15rem]">
          Open to full-time roles as an AI engineer, agentic AI developer, AI automation engineer or full-stack AI
          engineer. Replies within one working day.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href="/#contact" className="btn btn-ink">
            Get in touch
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
