import ContactForm from "@/components/ContactForm";
import CopyButton from "@/components/CopyButton";
import Experience from "@/components/Experience";
import Ext from "@/components/Ext";
import LayerRail from "@/components/LayerRail";
import RoleRotator from "@/components/RoleRotator";
import { LayerTag, SectionHead } from "@/components/Sections";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import {
  approach,
  availability,
  competencies,
  depthIn,
  experience,
  heroReadout,
  homeLayers as L,
  lastDepth,
  quickFacts,
  site,
  skills,
} from "@/lib/content";

const D = (id: string) => depthIn(L, id);

/* ---------------------------------------------------------------- hero */

function Portrait() {
  return (
    <figure className="relative order-first mx-auto w-full max-w-[230px] sm:max-w-[290px] lg:order-none lg:max-w-[360px]">
      {/* soft light behind the photo */}
      <div
        aria-hidden="true"
        className="absolute -inset-10 rounded-full bg-[radial-gradient(closest-side,rgba(196,242,91,0.16),rgba(106,215,255,0.06)_60%,transparent)] blur-2xl"
      />
      <div className="relative rounded-[30px] p-px [background:linear-gradient(160deg,rgba(196,242,91,0.65),rgba(255,255,255,0.07)_42%,rgba(106,215,255,0.4))] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.95)]">
        <div className="overflow-hidden rounded-[29px] bg-surface">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={site.portrait}
            alt="Shahnawaz Akhtar Fatmee in a dark suit"
            width={1003}
            height={1254}
            fetchPriority="high"
            className="block aspect-[4/5] w-full object-cover"
          />
        </div>
      </div>
      <figcaption
        data-solid
        className="glass absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap !rounded-full px-4 py-2 text-sm text-ink/85"
      >
        <svg viewBox="0 0 24 24" className="size-4 fill-none stroke-signal" strokeWidth="1.8" aria-hidden="true">
          <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
          <circle cx="12" cy="9.5" r="2.5" />
        </svg>
        {site.location} · Remote-ready
      </figcaption>
    </figure>
  );
}

function Hero() {
  return (
    <section id="top" data-depth={0} className="relative flex min-h-[100svh] items-center pb-28 pt-32">
      <div className="shell grid items-center gap-16 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-20">
        <div className="flex flex-col gap-8">
          <p className="inline-flex w-fit items-center gap-2.5 rounded-full border border-signal/30 bg-signal/[0.07] px-3.5 py-1.5 text-sm text-ink/90">
            <span className="pulse-dot inline-block size-2 shrink-0 rounded-full bg-signal" aria-hidden="true" />
            {availability.status}
          </p>

          <h1 className="@container flex flex-col gap-3">
            <span className="text-xl font-medium text-ink/75 md:text-2xl">Hi, I&apos;m {site.name}</span>
            <span className="sr-only">: {availability.roles.join(", ")}</span>
            {/* sized to the column, so the longest role still fits on one line */}
            <span className="display min-h-[1.1em] text-[clamp(1.6rem,8.8cqi,4.6rem)] !leading-[1.05]">
              <RoleRotator roles={availability.roles} />
            </span>
          </h1>

          <div className="flex max-w-[58ch] flex-col gap-3">
            <p className="text-lg leading-relaxed text-ink/70 md:text-xl md:leading-relaxed">{availability.pitch}</p>
            <p className="text-sm text-muted">{availability.now}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a href="#contact" className="btn btn-signal">
              Hire me <span aria-hidden="true">→</span>
            </a>
            <a href="/projects/" className="btn btn-line">
              Explore my projects
            </a>
            <a href={site.resume} download className="px-2 text-sm text-muted underline hover:text-ink">
              Résumé (PDF)
            </a>
          </div>

          <div className="flex flex-col gap-6 border-t border-line pt-7">
            <dl className="flex flex-wrap gap-x-12 gap-y-5">
              {heroReadout.map((r) => (
                <div key={r.k} className="flex flex-col gap-0.5">
                  <dd className="display order-1 text-2xl tabular-nums md:text-[1.75rem]">{r.v}</dd>
                  <dt className="order-2 text-sm text-muted">{r.k}</dt>
                </div>
              ))}
            </dl>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.72rem] text-muted">
              <span className="text-ink/60">Works with</span>
              {availability.stack.map((t, i) => (
                <span key={t} className="flex items-center gap-3">
                  {i > 0 && <span aria-hidden="true">·</span>}
                  {t}
                </span>
              ))}
            </p>
          </div>
        </div>
        <Portrait />
      </div>

      <p className="cue label absolute bottom-7 left-1/2 hidden -translate-x-1/2 whitespace-nowrap sm:block" aria-hidden="true">
        scroll ↓
      </p>
    </section>
  );
}

/* ---------------------------------------------------------------- approach */

const PILLAR_ICONS: Record<string, React.ReactNode> = {
  security: <path d="M12 3 5 6v5c0 4.6 3 8.4 7 10 4-1.6 7-5.4 7-10V6l-7-3Zm-3 9 2 2 4-4" />,
  latency: <path d="M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z" />,
  cost: (
    <>
      <path d="M4 17 9.5 11l3.5 3.5L20 7" />
      <path d="M15 7h5v5" />
    </>
  ),
};

function Approach() {
  return (
    <section id="approach" data-depth={D("approach")} className="py-32 md:py-44">
      <div className="shell">
        <div className="reveal">
          <SectionHead layers={L} depth={D("approach")} title={approach.title} intro={approach.intro} />
        </div>

        {/* open model → fine-tune → own servers → result, with a signal running through it */}
        <div data-solid className="glass reveal px-7 py-8 md:px-10">
          <div className="relative">
            <div aria-hidden="true" className="absolute bottom-3 left-3 top-3 w-px bg-line md:hidden">
              <span className="flow-dot-v absolute left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal shadow-[0_0_14px_3px_rgba(196,242,91,0.6)]" />
            </div>
            <div aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-3 hidden h-px bg-line md:block">
              <span className="flow-dot absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal shadow-[0_0_14px_3px_rgba(196,242,91,0.6)]" />
            </div>
            <ol className="relative grid gap-7 md:grid-cols-4 md:gap-4">
              {approach.pipeline.map((step, i) => {
                const last = i === approach.pipeline.length - 1;
                return (
                  <li key={step} className="flex items-center gap-4 md:flex-col md:gap-3 md:text-center">
                    <span
                      className={`grid size-6 shrink-0 place-items-center rounded-full border font-mono text-[0.62rem] ${
                        last ? "border-signal bg-signal text-signal-ink" : "border-signal/50 bg-surface text-signal"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <span className={`text-[0.95rem] ${last ? "font-medium text-ink" : "text-ink/75"}`}>{step}</span>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {approach.pillars.map((p) => (
            <article
              key={p.id}
              data-solid
              className="glass reveal flex flex-col gap-4 p-7 transition-[translate,border-color] duration-300 hover:-translate-y-1 hover:border-signal/30"
            >
              <span className="grid size-10 place-items-center rounded-xl border border-signal/25 bg-signal/[0.07]">
                <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-signal" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {PILLAR_ICONS[p.id]}
                </svg>
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="text-xl font-semibold">{p.title}</h3>
                <p className="text-ink/85">{p.lead}</p>
              </div>
              <p className="leading-relaxed text-ink/60">{p.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- work */

function Work() {
  return (
    <section id="work" data-depth={D("work")} className="py-24 md:py-32">
      <div className="shell">
        <a
          href="/projects/"
          data-solid
          className="glass reveal group flex flex-col items-start justify-between gap-8 p-8 transition-colors duration-300 hover:border-signal/40 md:flex-row md:items-center md:p-12"
        >
          <div className="flex flex-col gap-4">
            <LayerTag layers={L} depth={D("work")} />
            <h2 className="display text-[clamp(2rem,4.2vw,3.4rem)]">Explore my work</h2>
            <p className="text-lg text-ink/60">Every project opens live.</p>
          </div>
          <span className="btn btn-signal shrink-0">
            View all projects <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
          </span>
        </a>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- skills */

function Stack() {
  return (
    <section id="stack" data-depth={D("stack")} className="py-32 md:py-44">
      <div className="shell">
        <div className="reveal">
          <SectionHead layers={L} depth={D("stack")} title="Skills" intro="What I bring to an AI team, each backed by live work." />
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {competencies.map((c) => (
            <article key={c.no} data-solid className="glass reveal flex flex-col gap-4 p-7">
              <span className="font-mono text-xs text-signal">{c.no}</span>
              <h3 className="text-xl font-semibold leading-snug">{c.title}</h3>
              <p className="leading-relaxed text-ink/65">{c.body}</p>
              <p className="mt-auto flex flex-wrap gap-x-3 gap-y-1 border-t border-line pt-4 text-sm">
                <span className="text-muted">Proven in</span>
                {c.proof.map((p) => (
                  <a key={p.href + p.label} href={p.href} className="text-ink/85 underline decoration-line underline-offset-4 hover:text-signal hover:decoration-signal">
                    {p.label}
                  </a>
                ))}
              </p>
            </article>
          ))}
        </div>

        <dl data-solid className="glass reveal mt-5 flex flex-col px-7">
          {skills.map((s, i) => (
            <div key={s.group} className={`grid gap-1.5 py-5 md:grid-cols-[220px_minmax(0,1fr)] md:gap-8 ${i ? "border-t border-line" : ""}`}>
              <dt className="font-medium">{s.group}</dt>
              <dd className="leading-relaxed text-ink/65">{s.items.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- about + contact */

function About() {
  return (
    <section id="about" data-depth={D("about")} className="py-32 md:py-44">
      <div className="shell grid gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-16">
        <div className="flex flex-col">
          <SectionHead layers={L} depth={D("about")} title="I care about what happens after the demo." />
          <div className="-mt-6 flex max-w-[62ch] flex-col gap-5 text-lg leading-relaxed md:-mt-10">
            <p className="text-ink/80">
              I&apos;m an AI engineer from Lucknow, India. I build production AI at Swaran Soft, and I&apos;m building
              InfluPort, my own startup, end to end.
            </p>
            <p className="text-ink/60">
              A demo only has to work once. A real system has to work on the thousandth call. Does the assistant say
              &quot;I don&apos;t know&quot; when it should? How long does the caller wait? What happens when a tool fails
              overnight? I measure those things, and the numbers on this site come from that work.
            </p>
          </div>

          <ol data-solid className="glass reveal mt-12 flex flex-col px-7">
            {experience.map((e, i) => (
              <li key={e.title} className={`grid gap-2 py-6 md:grid-cols-[140px_minmax(0,1fr)] md:gap-6 ${i ? "border-t border-line" : ""}`}>
                <p className="text-sm text-muted md:pt-0.5">{e.when}</p>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-semibold leading-snug">
                    {e.title} <span className="font-normal text-muted">· {e.org}</span>
                  </h3>
                  <p className="text-[0.95rem] leading-relaxed text-ink/65">
                    {e.body}{" "}
                    {e.href && (
                      <a href={e.href} className="whitespace-nowrap text-signal hover:underline">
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
                      className="group mt-3 flex max-w-[440px] items-center gap-4 rounded-xl border border-line p-2.5 pr-4 transition-colors hover:border-signal/50"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={e.credential.thumb}
                        alt={e.credential.alt}
                        width={600}
                        height={392}
                        loading="lazy"
                        className="w-28 shrink-0 rounded-md border border-line object-cover md:w-36"
                      />
                      <span className="flex flex-col gap-1">
                        <span className="text-sm font-medium">B.Tech degree, First Division</span>
                        <span className="text-xs text-muted">{e.credential.caption}</span>
                        <span className="text-sm text-signal group-hover:underline">View certificate ↗</span>
                      </span>
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>

        <aside data-solid className="glass reveal flex flex-col gap-6 self-start p-7 lg:sticky lg:top-24">
          <div className="flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={site.avatar} alt="" width={56} height={56} className="size-14 rounded-2xl border border-ink/10 object-cover" />
            <div>
              <p className="font-semibold">{site.name}</p>
              <p className="text-sm text-muted">AI Engineer · Founder, InfluPort</p>
            </div>
          </div>
          <dl className="flex flex-col">
            {quickFacts.map((f) => (
              <div key={f.k} className="grid gap-1 border-t border-line py-3.5 sm:grid-cols-[110px_minmax(0,1fr)] sm:gap-4">
                <dt className="text-sm text-muted">{f.k}</dt>
                <dd className="text-[0.95rem] text-ink/85">{f.v}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-3">
            <a href={site.resume} download="Shahnawaz_Akhtar_Fatmee_Resume.pdf" className="btn btn-signal">
              Download résumé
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

function Contact() {
  return (
    <section id="contact" data-depth={D("contact")} className="py-32 md:py-44">
      <div className="shell grid items-start gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div className="flex flex-col gap-7">
          <LayerTag layers={L} depth={D("contact")} />
          <h2 className="display text-[clamp(2.2rem,4.6vw,3.6rem)]">Let&apos;s work together.</h2>
          <p className="max-w-[48ch] text-lg leading-relaxed text-ink/65">
            Hiring an AI engineer, agentic AI developer or AI automation engineer? I&apos;d like to hear about the role.
            I reply within one working day.
          </p>

          <div data-solid className="glass reveal flex flex-col px-7 py-2">
            <div className="flex flex-wrap items-center justify-between gap-3 py-4">
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="text-sm text-muted">Email</span>
                <span className="select-all break-all font-medium">{site.email}</span>
              </div>
              <CopyButton text={site.email} />
            </div>
            <div className="flex flex-col gap-0.5 border-t border-line py-4">
              <span className="text-sm text-muted">WhatsApp / phone</span>
              <Ext href={site.whatsapp} className="font-medium hover:text-signal">
                {site.phoneDisplay}
              </Ext>
            </div>
            <div className="grid grid-cols-2 border-t border-line py-4">
              <div className="flex flex-col gap-0.5">
                <span className="text-sm text-muted">LinkedIn</span>
                <Ext href={site.linkedin} className="font-medium hover:text-signal">
                  Profile
                </Ext>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-sm text-muted">GitHub</span>
                <Ext href={site.github} className="font-medium hover:text-signal">
                  Shahnawazfatmi
                </Ext>
              </div>
            </div>
          </div>
          <p className="text-sm text-muted">
            Based in {site.location}, {site.timezone}. Open to remote teams in India, the UK and the US.
          </p>
        </div>

        <div data-solid className="reveal">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <SiteHeader layers={L} />
      <LayerRail layers={L} />
      <Experience lastDepth={lastDepth(L)}>
        <main id="main">
          <Hero />
          <Approach />
          <Work />
          <Stack />
          <About />
          <Contact />
        </main>
        <SiteFooter />
      </Experience>
    </>
  );
}
