import AgentTrace from "@/components/AgentTrace";
import ContactForm from "@/components/ContactForm";
import CopyButton from "@/components/CopyButton";
import CountUp from "@/components/CountUp";
import Ext from "@/components/Ext";
import { InkIn, SectionBar, Ticker } from "@/components/Paper";
import PaperIntro from "@/components/PaperIntro";
import RoleRotator from "@/components/RoleRotator";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { approach, availability, competencies, experience, heroReadout, projects, quickFacts, site, skills } from "@/lib/content";

/* ---------------------------------------------------------------- front page */

function PositionWanted() {
  return (
    <aside className="box flex flex-col gap-4 p-5" aria-labelledby="wanted">
      <p className="kicker text-red">Classified</p>
      <h2 id="wanted" className="head -mt-2 border-b border-ink pb-3 text-[1.6rem] uppercase tracking-wide">
        Position wanted
      </h2>
      <p className="font-sans text-[0.8rem] uppercase tracking-[0.12em] text-muted">Seeking a full-time role as</p>
      <p className="head -mt-2 min-h-[2.5em] text-[1.7rem] leading-[1.15] [perspective:600px]">
        <span className="sr-only">{availability.roles.join(", ")}</span>
        <RoleRotator roles={availability.roles} />
      </p>
      <p className="copy !text-[0.95rem] !leading-relaxed">
        Ships production AI: agents, RAG and voice. Owns systems from design to deployment. Remote-ready, based in{" "}
        {site.location}.
      </p>
      <div className="flex flex-col gap-2">
        <a href="#contact" className="btn btn-ink">
          Hire me
        </a>
        <a href={site.resume} download className="btn btn-line">
          Résumé (PDF)
        </a>
      </div>
    </aside>
  );
}

function ByTheNumbers() {
  return (
    <section aria-labelledby="numbers" className="flex flex-col">
      <h2 id="numbers" className="kicker border-b border-ink pb-2">
        By the numbers
      </h2>
      <dl className="flex flex-col">
        {heroReadout.map((r) => (
          <div key={r.k} className="flex items-baseline justify-between gap-3 border-b border-hair py-3">
            <dt className="font-sans text-[0.82rem] text-ink-2">{r.k}</dt>
            <dd className="headline flex items-baseline gap-1.5 text-[1.7rem] tabular-nums">
              <span className="text-[0.55em] text-red" aria-hidden="true">
                ▲
              </span>
              <CountUp value={r.v} />
            </dd>
          </div>
        ))}
      </dl>
      <p className="caption pt-2">Measured on the Consiva systems before release.</p>
    </section>
  );
}

function InsideEdition() {
  return (
    <nav aria-labelledby="inside" className="flex flex-col">
      <h2 id="inside" className="kicker border-b border-ink pb-2">
        Inside this edition
      </h2>
      <ol className="flex flex-col">
        {projects.map((p, i) => (
          <li key={p.id} className="border-b border-hair">
            <a href={`/projects/#${p.id}`} className="group flex items-baseline justify-between gap-3 py-2.5">
              <span className="head text-[1rem] leading-snug transition-colors group-hover:text-red">{p.short}</span>
              <span className="label shrink-0 !text-[0.7rem]">B{i + 1}</span>
            </a>
          </li>
        ))}
      </ol>
      <a href="/projects/" className="link mt-3 font-sans text-[0.82rem] font-semibold">
        All projects, page B1 →
      </a>
    </nav>
  );
}

function FrontPage() {
  const [now, also] = availability.now.split(" · ");
  return (
    <section id="top" className="page pb-16 pt-8 md:pb-24">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-0">
        {/* lead story */}
        <article className="lg:col-span-6 lg:col-start-4 lg:border-x lg:border-hair lg:px-8">
          <p className="kicker text-red">Exclusive · Available for hire</p>
          <h1 className="headline mt-3 text-[clamp(2.4rem,5.2vw,4.1rem)]">
            <InkIn text="AI Engineer Ships Voice Agents, RAG and Agentic Systems to Production" />
          </h1>
          <p className="deck mt-5 text-[1.18rem] md:text-[1.28rem]">{availability.pitch}</p>
          <p className="byline mt-5 border-y border-hair py-2">
            By <b>{site.name}</b> · AI Engineer · {site.location}
          </p>

          <div className="mt-6 grid gap-6 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
            <figure>
              <div className="halftone colour-on-hover aspect-[4/5]" tabIndex={0} aria-label="Portrait. Hover or focus to see it in colour.">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={site.portrait} alt={`${site.name} in a dark suit`} width={1003} height={1254} fetchPriority="high" className="h-full object-cover" />
              </div>
              <figcaption className="caption mt-2 border-b border-hair pb-2">
                <b>{site.name}</b>, {now.charAt(0).toLowerCase() + now.slice(1)}. {also}.
              </figcaption>
            </figure>
            <div className="copy justify">
              <p className="dropcap">
                <span className="dateline">GURUGRAM —</span> Shahnawaz Akhtar Fatmee, an AI engineer from Patna, Bihar,
                builds production AI at Swaran Soft and is the founder of InfluPort, a creator-business platform he built
                end to end.
              </p>
              <p>
                A demo only has to work once, he says; a real system has to work on the thousandth call. Does the
                assistant say &ldquo;I don&apos;t know&rdquo; when it should? How long does the caller wait? What
                happens when a tool fails overnight?
              </p>
              <p>
                He measures those things, and the figures in this edition come from that work. He is now looking for a
                challenging role on an AI team.
              </p>
              <p className="!indent-0 pt-2">
                <a href="/projects/" className="link font-sans text-[0.85rem] font-semibold">
                  Continued in Projects, page B1 →
                </a>
              </p>
            </div>
          </div>
        </article>

        {/* left rail */}
        <div className="flex flex-col gap-8 sm:grid sm:grid-cols-2 lg:order-first lg:col-span-3 lg:flex lg:pr-8">
          <PositionWanted />
          <ByTheNumbers />
        </div>

        {/* right rail */}
        <div className="flex flex-col gap-8 sm:grid sm:grid-cols-2 lg:col-span-3 lg:flex lg:pl-8">
          <AgentTrace />
          <InsideEdition />
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- opinion */

function Opinion() {
  const cost = approach.pillars.find((p) => p.id === "cost")!;
  return (
    <section id="approach" className="page py-16 md:py-24">
      <SectionBar label="Opinion" note="The engineer's column" />
      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <article className="reveal lg:col-span-8">
          <p className="kicker text-red">Engineering</p>
          <h2 className="headline mt-3 text-[clamp(2rem,4.2vw,3.3rem)]">{approach.title}</h2>
          <p className="deck mt-4 text-[1.15rem]">Why I fine-tune open models and run them on our own servers.</p>
          <p className="byline mt-4 border-y border-hair py-2">
            By <b>{site.name}</b>
          </p>
          <div className="copy justify mt-6 max-w-[68ch]">
            <p className="dropcap">{approach.intro}</p>
          </div>
        </article>

        <aside className="reveal flex flex-col justify-center border-y-[3px] border-ink py-8 lg:col-span-4">
          <p className="headline text-[1.75rem] italic !leading-[1.2]">&ldquo;{cost.body.split(". ")[0]}.&rdquo;</p>
          <p className="byline mt-4">— From the column</p>
        </aside>
      </div>

      {/* Fig. 1: the pipeline */}
      <figure className="reveal box mt-12 p-6 md:p-8">
        <div className="relative">
          <div aria-hidden="true" className="absolute bottom-4 left-[15px] top-4 w-px bg-ink/40 md:hidden">
            <span className="flow-dot-v absolute left-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red" />
          </div>
          <div aria-hidden="true" className="absolute left-[15px] right-[calc(25%-15px)] top-[15px] hidden h-px bg-ink/40 md:block">
            <span className="flow-dot absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red" />
          </div>
          <ol className="relative grid gap-6 md:grid-cols-4 md:gap-6">
            {approach.pipeline.map((step, i) => {
              const last = i === approach.pipeline.length - 1;
              return (
                <li key={step} className="flex items-center gap-4 md:flex-col md:items-start">
                  <span
                    className={`head grid size-[31px] shrink-0 place-items-center rounded-full border border-ink text-[0.95rem] ${last ? "bg-ink text-paper" : "bg-paper"}`}
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <span className={`head text-[1.15rem] ${last ? "" : "text-ink-2"}`}>{step}</span>
                </li>
              );
            })}
          </ol>
        </div>
        <figcaption className="caption mt-6 border-t border-hair pt-3">
          <b>Fig. 1</b> From an open model to private, fast, lower-cost inference.
        </figcaption>
      </figure>

      <div className="mt-12 grid md:grid-cols-3 md:divide-x md:divide-hair">
        {approach.pillars.map((p, i) => (
          <article key={p.id} className={`reveal border-t border-ink py-6 md:border-t-0 md:py-0 ${i === 0 ? "md:pr-8" : i === 1 ? "md:px-8" : "md:pl-8"}`}>
            <p className="kicker text-red">{p.title}</p>
            <h3 className="head mt-2 text-[1.45rem]">{p.lead}</h3>
            <p className="copy mt-3">{p.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- work */

const CLIPS = ["/shots/thumbs/consiva-rag.webp", "/shots/thumbs/workbench.webp", "/shots/thumbs/influport.webp"];

function Work() {
  return (
    <section id="work" className="page py-16 md:py-24">
      <SectionBar label="Section B · Technology" note="Six projects, each one live" />
      <div className="reveal mt-10 grid items-center gap-10 lg:grid-cols-12">
        <div className="flex flex-col items-start gap-5 lg:col-span-4">
          <h2 className="headline text-[clamp(2.2rem,4.6vw,3.6rem)]">Explore my work</h2>
          <p className="deck text-[1.15rem]">Every project, reported in full. Click any one to open it live.</p>
          <a href="/projects/" className="btn btn-ink">
            Read Section B →
          </a>
        </div>
        <a href="/projects/" className="grid grid-cols-3 gap-4 lg:col-span-8" aria-label="View all projects">
          {CLIPS.map((src, i) => (
            <span key={src} className={`halftone colour-on-hover border border-ink ${i === 1 ? "lg:-translate-y-4" : ""}`}>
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
    <section id="stack" className="page py-16 md:py-24">
      <SectionBar label="Classifieds" note="Skills & services" />
      <h2 className="sr-only">Skills</h2>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {competencies.map((c) => (
          <article key={c.no} className="reveal box flex flex-col p-6">
            <h3 className="head border-b-[3px] border-double border-ink pb-3 text-center text-[1.35rem] uppercase tracking-wide">{c.title}</h3>
            <p className="copy mt-4">{c.body}</p>
            <p className="mt-auto flex flex-wrap gap-x-3 gap-y-1 border-t border-hair pt-3 font-sans text-[0.82rem]">
              <span className="text-muted">Proven in:</span>
              {c.proof.map((p) => (
                <a key={p.href + p.label} href={p.href} className="link font-semibold">
                  {p.label}
                </a>
              ))}
            </p>
          </article>
        ))}
      </div>

      <dl className="reveal mt-12 gap-8 [column-rule:1px_solid_var(--hair)] sm:columns-2 lg:columns-3">
        {skills.map((s) => (
          <div key={s.group} className="mb-6 break-inside-avoid border-t border-ink pt-3">
            <dt className="kicker">{s.group}</dt>
            <dd className="copy mt-1.5 !text-[0.98rem]">{s.items.join(" · ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ---------------------------------------------------------------- profile */

function Profile() {
  return (
    <section id="about" className="page py-16 md:py-24">
      <SectionBar label="Profile" note="The record" />
      <div className="mt-10 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <h2 className="headline reveal text-[clamp(2rem,4.2vw,3.3rem)]">I care about what happens after the demo.</h2>
          <p className="deck reveal mt-4 text-[1.15rem]">
            An AI engineer from Patna, Bihar, now based in Gurugram, building production AI at Swaran Soft and his own
            startup, InfluPort.
          </p>

          <ol className="timeline reveal relative mt-10 flex flex-col">
            <span aria-hidden="true" className="absolute bottom-6 left-0 top-7 w-px bg-hair">
              <span className="tl-fill absolute inset-0 origin-top bg-red" />
            </span>
            {experience.map((e) => (
              <li key={e.title} className="relative grid gap-2 border-t border-ink py-6 pl-8 md:grid-cols-[140px_minmax(0,1fr)] md:gap-8">
                <span aria-hidden="true" className="absolute left-[-4px] top-[30px] size-[9px] rounded-full border border-ink bg-paper" />
                <p className="label md:pt-1">{e.when}</p>
                <div className="flex flex-col gap-2">
                  <h3 className="head text-[1.25rem]">
                    {e.title} <span className="font-serif font-normal italic text-muted">· {e.org}</span>
                  </h3>
                  <p className="copy">
                    {e.body}{" "}
                    {e.href && (
                      <a href={e.href} className="link whitespace-nowrap font-sans text-[0.85rem] font-semibold">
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
                      className="group mt-3 flex max-w-[460px] -rotate-1 items-center gap-4 border border-ink bg-paper p-3 pr-5 shadow-[4px_5px_0_rgba(22,19,15,0.18)] transition-transform hover:rotate-0"
                    >
                      <span className="halftone colour-on-hover w-28 shrink-0 md:w-36">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={e.credential.thumb} alt={e.credential.alt} width={600} height={392} loading="lazy" />
                      </span>
                      <span className="flex flex-col gap-1">
                        <span className="kicker text-red">Clipping</span>
                        <span className="head text-[1rem]">B.Tech degree, First Division</span>
                        <span className="caption">{e.credential.caption}</span>
                        <span className="font-sans text-[0.8rem] font-semibold group-hover:text-red">View certificate ↗</span>
                      </span>
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>

        <aside className="reveal box flex flex-col gap-5 self-start p-6 lg:sticky lg:top-20 lg:col-span-4">
          <div className="flex items-center gap-4 border-b border-ink pb-4">
            <span className="halftone size-[64px] shrink-0 rounded-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={site.avatar} alt="" width={64} height={64} className="size-full object-cover" />
            </span>
            <div>
              <p className="kicker text-red">Fact file</p>
              <p className="head text-[1.15rem]">{site.name}</p>
            </div>
          </div>
          <dl className="flex flex-col">
            {quickFacts.map((f) => (
              <div key={f.k} className="grid gap-1 border-b border-hair py-3 last:border-0 sm:grid-cols-[96px_minmax(0,1fr)] sm:gap-4">
                <dt className="label !text-[0.7rem] sm:pt-0.5">{f.k}</dt>
                <dd className="text-[0.95rem] leading-snug">{f.v}</dd>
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
    <section id="contact" className="page py-16 md:py-24">
      <SectionBar label="Letters" note="Write to the engineer" />
      <div className="mt-10 grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="reveal flex flex-col gap-6">
          <h2 className="headline text-[clamp(2.4rem,5.4vw,4.2rem)]">Let&apos;s work together.</h2>
          <p className="deck max-w-[46ch] text-[1.18rem]">
            Hiring an AI engineer, agentic AI developer or AI automation engineer? I&apos;d like to hear about the role. I
            reply within one working day.
          </p>
          <div className="flex flex-wrap items-center gap-4 border-y border-ink py-4">
            <a href={`mailto:${site.email}`} className="link head break-all text-[clamp(1.3rem,2.4vw,1.85rem)]">
              {site.email}
            </a>
            <CopyButton text={site.email} />
          </div>
          <dl className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {[
              { k: "WhatsApp / phone", v: site.phoneDisplay, href: site.whatsapp },
              { k: "LinkedIn", v: "Profile", href: site.linkedin },
              { k: "GitHub", v: "Shahnawazfatmi", href: site.github },
            ].map((c) => (
              <div key={c.k} className="flex flex-col gap-1">
                <dt className="label !text-[0.7rem]">{c.k}</dt>
                <dd>
                  <Ext href={c.href} className="link">
                    {c.v}
                  </Ext>
                </dd>
              </div>
            ))}
          </dl>
          <p className="caption">
            Based in {site.location}, {site.timezone}. Open to remote teams in India, the UK and the US.
          </p>
        </div>

        <div className="reveal">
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
