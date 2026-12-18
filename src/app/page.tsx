import ContactForm from "@/components/ContactForm";
import CopyButton from "@/components/CopyButton";
import CountUp from "@/components/CountUp";
import Ext from "@/components/Ext";
import { InkIn, SectionBar, Ticker } from "@/components/Paper";
import PaperIntro from "@/components/PaperIntro";
import RoleRotator from "@/components/RoleRotator";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { approach, availability, competencies, experience, heroReadout, quickFacts, site, skills } from "@/lib/content";

/* ---------------------------------------------------------------- front page */

function FrontPage() {
  return (
    <section id="top" className="page pb-24 pt-14 md:pb-32 md:pt-20">
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="kicker text-red">Exclusive · Available for hire</p>
          <h1 className="headline mt-5 text-[clamp(2.7rem,6vw,5.2rem)]">
            <InkIn text="AI Engineer Who Ships Agents, RAG and Voice AI" />
          </h1>
          <p className="deck mt-7 max-w-[44ch] text-[1.2rem] md:text-[1.32rem]">{availability.pitch}</p>

          <p className="mt-10 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-y border-hair py-4">
            <span className="label">Now seeking</span>
            <span className="head min-w-[12ch] text-[1.5rem] [perspective:600px]">
              <span className="sr-only">{availability.roles.join(", ")}</span>
              <RoleRotator roles={availability.roles} />
            </span>
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#contact" className="btn btn-ink">
              Hire me
            </a>
            <a href="/projects/" className="btn btn-line">
              Explore my work →
            </a>
          </div>
        </div>

        <figure className="mx-auto w-full max-w-[400px] lg:col-span-5 lg:mr-0">
          <div className="halftone aspect-[4/5] border border-ink">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={site.portrait} alt={`${site.name} in a dark suit`} width={1003} height={1254} fetchPriority="high" className="h-full object-cover" />
          </div>
          <figcaption className="caption mt-3">
            <b>{site.name}</b> · {site.location}
          </figcaption>
        </figure>
      </div>

      <dl className="mt-20 grid grid-cols-3 border-t border-ink md:mt-28">
        {heroReadout.map((r, i) => (
          <div key={r.k} className={`flex flex-col gap-1 pt-6 ${i > 0 ? "border-l border-hair pl-4 md:pl-8" : ""}`}>
            <dd className="headline order-1 text-[clamp(1.8rem,4vw,3rem)] tabular-nums">
              <CountUp value={r.v} />
            </dd>
            <dt className="order-2 font-sans text-[0.8rem] text-muted md:text-[0.88rem]">{r.k}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ---------------------------------------------------------------- opinion */

function Opinion() {
  return (
    <section id="approach" className="page py-24 md:py-32">
      <SectionBar label="Opinion" note="The engineer's column" />
      <div className="mt-14 grid gap-14 md:mt-20 lg:grid-cols-12 lg:gap-16">
        <div className="reveal lg:col-span-6">
          <h2 className="headline text-[clamp(2.1rem,4.4vw,3.5rem)]">{approach.title}</h2>
          <p className="deck mt-6 max-w-[46ch] text-[1.15rem]">{approach.intro}</p>
        </div>

        {/* Fig. 1: the pipeline */}
        <figure className="reveal lg:col-span-5 lg:col-start-8">
          <div className="relative">
            <div aria-hidden="true" className="absolute bottom-4 left-[15px] top-4 w-px bg-ink/30">
              <span className="flow-dot-v absolute left-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red" />
            </div>
            <ol className="relative flex flex-col gap-7">
              {approach.pipeline.map((step, i) => {
                const last = i === approach.pipeline.length - 1;
                return (
                  <li key={step} className="flex items-center gap-5">
                    <span
                      className={`head grid size-[31px] shrink-0 place-items-center rounded-full border border-ink text-[0.95rem] ${last ? "bg-ink text-paper" : "bg-paper"}`}
                      aria-hidden="true"
                    >
                      {i + 1}
                    </span>
                    <span className={`head text-[1.2rem] ${last ? "" : "text-ink-2"}`}>{step}</span>
                  </li>
                );
              })}
            </ol>
          </div>
          <figcaption className="caption mt-6">
            <b>Fig. 1</b> From an open model to private, fast, lower-cost inference.
          </figcaption>
        </figure>
      </div>

      <div className="mt-20 grid gap-10 border-t border-ink pt-10 md:grid-cols-3 md:gap-0">
        {approach.pillars.map((p, i) => (
          <div key={p.id} className={`reveal ${i > 0 ? "md:border-l md:border-hair md:pl-8" : ""} ${i < 2 ? "md:pr-8" : ""}`}>
            <p className="kicker text-red">{p.title}</p>
            <p className="head mt-3 text-[1.4rem]">{p.lead}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- work */

const CLIPS = ["/shots/thumbs/consiva-rag.webp", "/shots/thumbs/workbench.webp", "/shots/thumbs/influport.webp"];

function Work() {
  return (
    <section id="work" className="page py-24 md:py-32">
      <SectionBar label="Section B · Technology" note="Six projects, each one live" />
      <div className="reveal mt-14 grid items-center gap-12 md:mt-20 lg:grid-cols-12">
        <div className="flex flex-col items-start gap-6 lg:col-span-4">
          <h2 className="headline text-[clamp(2.2rem,4.6vw,3.6rem)]">Explore my work</h2>
          <a href="/projects/" className="btn btn-ink">
            View all projects →
          </a>
        </div>
        <a href="/projects/" className="grid grid-cols-3 gap-4 md:gap-6 lg:col-span-8" aria-label="View all projects">
          {CLIPS.map((src, i) => (
            <span key={src} className={`halftone colour-on-hover border border-ink ${i === 1 ? "lg:-translate-y-5" : ""}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" width={720} height={450} loading="lazy" className="aspect-[4/3] object-cover object-top" />
            </span>
          ))}
        </a>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- skills */

function Classifieds() {
  return (
    <section id="stack" className="page py-24 md:py-32">
      <SectionBar label="Classifieds" note="Skills" />
      <h2 className="sr-only">Skills</h2>

      <div className="mt-14 grid gap-6 md:mt-20 md:grid-cols-3">
        {competencies.map((c) => (
          <article key={c.no} className="reveal box flex flex-col p-7">
            <h3 className="head border-b-[3px] border-double border-ink pb-4 text-[1.3rem] uppercase tracking-wide">{c.title}</h3>
            <p className="mt-5 text-[1.02rem] leading-relaxed text-ink-2">{c.body}</p>
            <p className="mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-6 font-sans text-[0.8rem]">
              {c.proof.map((p) => (
                <a key={p.href + p.label} href={p.href} className="link font-semibold">
                  {p.label}
                </a>
              ))}
            </p>
          </article>
        ))}
      </div>

      <dl className="reveal mt-20 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s) => (
          <div key={s.group}>
            <dt className="kicker border-b border-ink pb-2">{s.group}</dt>
            <dd className="mt-3 text-[1rem] leading-relaxed text-ink-2">{s.items.join(" · ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ---------------------------------------------------------------- profile */

function Profile() {
  return (
    <section id="about" className="page py-24 md:py-32">
      <SectionBar label="Profile" note="The record" />
      <div className="mt-14 grid gap-16 md:mt-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="headline reveal text-[clamp(2.1rem,4.4vw,3.5rem)]">I care about what happens after the demo.</h2>

          <ol className="timeline reveal relative mt-14 flex flex-col">
            <span aria-hidden="true" className="absolute bottom-8 left-0 top-9 w-px bg-hair">
              <span className="tl-fill absolute inset-0 origin-top bg-red" />
            </span>
            {experience.map((e) => (
              <li key={e.title} className="relative flex flex-col gap-1.5 border-t border-hair py-7 pl-9">
                <span aria-hidden="true" className="absolute left-[-4px] top-[34px] size-[9px] rounded-full border border-ink bg-paper" />
                <p className="label !text-[0.72rem]">{e.when}</p>
                <h3 className="head text-[1.25rem]">
                  {e.title} <span className="font-serif font-normal italic text-muted">· {e.org}</span>
                </h3>
                <p className="text-[1rem] leading-relaxed text-ink-2">
                  {e.body}{" "}
                  {e.href && (
                    <a href={e.href} className="link whitespace-nowrap font-sans text-[0.82rem] font-semibold">
                      See it →
                    </a>
                  )}
                </p>
                {e.credential && (
                  <a
                    id="degree"
                    href={e.credential.full}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-4 flex max-w-[400px] -rotate-1 items-center gap-4 border border-ink bg-paper p-3 pr-5 shadow-[4px_5px_0_rgba(22,19,15,0.15)] transition-transform hover:rotate-0"
                  >
                    <span className="halftone colour-on-hover w-24 shrink-0 md:w-28">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={e.credential.thumb} alt={e.credential.alt} width={600} height={392} loading="lazy" />
                    </span>
                    <span className="flex flex-col gap-1">
                      <span className="head text-[1rem]">B.Tech degree</span>
                      <span className="font-sans text-[0.8rem] font-semibold group-hover:text-red">View certificate ↗</span>
                    </span>
                  </a>
                )}
              </li>
            ))}
          </ol>
        </div>

        <aside className="reveal flex flex-col gap-6 self-start lg:sticky lg:top-24 lg:col-span-4 lg:col-start-9">
          <div className="flex items-center gap-4">
            <span className="halftone size-[60px] shrink-0 rounded-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={site.avatar} alt="" width={60} height={60} className="size-full object-cover" />
            </span>
            <div>
              <p className="kicker text-red">Fact file</p>
              <p className="head text-[1.15rem]">{site.name}</p>
            </div>
          </div>
          <dl className="flex flex-col border-t border-ink">
            {quickFacts.map((f) => (
              <div key={f.k} className="flex flex-col gap-0.5 border-b border-hair py-4">
                <dt className="label !text-[0.7rem]">{f.k}</dt>
                <dd className="text-[1rem]">{f.v}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-2">
            <a href={site.resume} download="Shahnawaz_Akhtar_Fatmee_Resume.pdf" className="btn btn-ink">
              Résumé
            </a>
            <Ext href={site.linkedin} className="btn btn-line">
              LinkedIn
            </Ext>
          </div>
        </aside>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- letters */

function Letters() {
  return (
    <section id="contact" className="page py-24 md:py-32">
      <SectionBar label="Letters" note="Write to the engineer" />
      <div className="mt-14 grid items-start gap-14 md:mt-20 lg:grid-cols-12 lg:gap-16">
        <div className="reveal flex flex-col gap-8 lg:col-span-5">
          <h2 className="headline text-[clamp(2.5rem,5.4vw,4.2rem)]">Let&apos;s work together.</h2>
          <p className="deck text-[1.18rem]">I reply within one working day.</p>
          <div className="flex flex-wrap items-center gap-4 border-y border-ink py-5">
            <a href={`mailto:${site.email}`} className="link head break-all text-[clamp(1.25rem,2.2vw,1.7rem)]">
              {site.email}
            </a>
            <CopyButton text={site.email} />
          </div>
          <ul className="flex flex-wrap gap-x-8 gap-y-3 font-sans text-[0.9rem]">
            <li>
              <Ext href={site.whatsapp} className="link">
                WhatsApp
              </Ext>
            </li>
            <li>
              <Ext href={site.linkedin} className="link">
                LinkedIn
              </Ext>
            </li>
            <li>
              <Ext href={site.github} className="link">
                GitHub
              </Ext>
            </li>
          </ul>
        </div>

        <div className="reveal lg:col-span-6 lg:col-start-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <PaperIntro />
      <SiteHeader />
      <Ticker />
      <main id="main">
        <FrontPage />
        <Opinion />
        <Work />
        <Classifieds />
        <Profile />
        <Letters />
      </main>
      <SiteFooter />
    </>
  );
}
