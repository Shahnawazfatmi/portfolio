import ContactForm from "@/components/ContactForm";
import CopyButton from "@/components/CopyButton";
import Experience from "@/components/Experience";
import LayerRail from "@/components/LayerRail";
import ShotFrame from "@/components/ShotFrame";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import {
  availability,
  competencies,
  depthOf,
  experience,
  heroReadout,
  lab,
  layers,
  principles,
  process,
  projects,
  quickFacts,
  site,
  skills,
  type Project,
} from "@/lib/content";

const layerName = (depth: number) => layers.find((l) => l.depth === depth)?.name ?? "";

function LayerTag({ depth, className = "" }: { depth: number; className?: string }) {
  return (
    <p className={`label ${className}`}>
      <span className="text-signal">layer_{String(depth).padStart(2, "0")}</span> // {layerName(depth)}
    </p>
  );
}

function SectionHead({ depth, title, intro }: { depth: number; title: React.ReactNode; intro?: string }) {
  return (
    <header className="mb-12 flex max-w-[780px] flex-col gap-5 md:mb-16">
      <LayerTag depth={depth} />
      <h2 className="display text-[clamp(2.1rem,4.6vw,3.8rem)]">{title}</h2>
      {intro && <p className="max-w-[60ch] text-lg text-ink/75">{intro}</p>}
    </header>
  );
}

function Ext({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children} <span aria-hidden="true">↗</span>
    </a>
  );
}

/* ---------------------------------------------------------------- sections */

function Portrait() {
  return (
    <figure className="relative order-first mx-auto w-full max-w-[260px] sm:max-w-[340px] lg:order-none lg:max-w-[400px]">
      {/* warm glow that picks up the photo's golden lights */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[40px] bg-[radial-gradient(ellipse_at_40%_30%,rgba(255,196,80,0.22),rgba(196,242,91,0.12)_45%,transparent_72%)] blur-2xl"
      />
      <div className="relative rounded-[30px] p-[1.5px] [background:linear-gradient(150deg,#ffd36b,#c4f25b_45%,#6ad7ff)] shadow-[0_30px_80px_-24px_rgba(0,0,0,0.85)]">
        <div className="relative overflow-hidden rounded-[28.5px] bg-surface">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={site.portrait}
            alt="Shahnawaz Akhtar Fatmee in a dark suit"
            width={1003}
            height={1254}
            fetchPriority="high"
            className="block aspect-[4/5] w-full object-cover"
          />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg/85 to-transparent" />
        </div>
      </div>
      <figcaption data-solid className="glass absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap !rounded-full px-4 py-2.5">
        <span className="pulse-dot size-2 rounded-full bg-signal" aria-hidden="true" />
        <span className="flex flex-col leading-tight">
          <span className="text-sm font-semibold">Shahnawaz Akhtar Fatmee</span>
          <span className="label !text-[0.58rem]">AI Engineer · Founder, InfluPort</span>
        </span>
      </figcaption>
    </figure>
  );
}

function Availability() {
  return (
    <div data-solid className="glass flex max-w-[680px] flex-col gap-4 p-5 md:p-6">
      <p className="label flex items-center gap-2 !text-signal">
        <span className="pulse-dot inline-block size-1.5 rounded-full bg-signal" aria-hidden="true" />
        {availability.status} · open to new challenges
      </p>
      <p className="text-ink/85">{availability.pitch}</p>
      <div className="grid gap-4 border-t border-line pt-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <span className="label">Full-time roles</span>
          <ul className="flex flex-wrap gap-1.5">
            {availability.roles.map((r) => (
              <li key={r} className="chip !text-ink/90">
                {r}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-2">
          <span className="label">Freelance &amp; contract</span>
          <ul className="flex flex-wrap gap-1.5">
            {availability.freelance.map((r) => (
              <li key={r} className="chip !text-ink/90">
                {r}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="text-sm text-muted">{availability.where}</p>
    </div>
  );
}

function Hero() {
  return (
    <section id="top" data-depth={0} className="relative flex min-h-[100svh] items-center pb-24 pt-28">
      <div className="shell grid items-center gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-10">
       <div>
        <div className="flex max-w-[860px] flex-col gap-8">
          <p className="label flex items-start gap-3">
            <span className="pulse-dot mt-[0.3em] inline-block size-2 shrink-0 rounded-full bg-signal" aria-hidden="true" />
            <span>
              <span className="text-signal">layer_00</span> // input · open to AI engineering roles &amp; freelance projects
            </span>
          </p>

          <h1 className="display text-[clamp(3rem,7.2vw,6.4rem)] !leading-[0.9]">
            I build AI
            <br />
            that <span className="text-signal">ships.</span>
          </h1>

          <p className="max-w-[60ch] text-lg text-ink/80 md:text-xl">
            I&apos;m Shahnawaz Akhtar Fatmee, an AI engineer, full-stack AI developer and the founder of{" "}
            <a href="#influport" className="font-semibold text-founder hover:underline">
              InfluPort
            </a>
            . I design, build, evaluate and deploy AI agents, RAG assistants and voice AI that run in production, not
            just in demos. Every project below is live: click it and it opens.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a href="#contact" className="btn btn-signal">
              Hire me <span aria-hidden="true">→</span>
            </a>
            <a href="#work" className="btn btn-line">
              Fly through the work <span aria-hidden="true">↓</span>
            </a>
            <a href={site.resume} download className="px-2 text-sm text-muted underline hover:text-ink">
              Résumé (PDF)
            </a>
          </div>

          <Availability />
        </div>

        <dl className="mt-10 grid max-w-[860px] grid-cols-2 overflow-hidden rounded-2xl border border-line sm:grid-cols-4">
          {heroReadout.map((r, i) => (
            <div
              key={r.k}
              className={`flex flex-col gap-1 bg-bg/60 p-4 backdrop-blur-md md:p-5 ${i % 2 ? "border-l border-line" : ""} ${
                i >= 2 ? "border-t border-line sm:border-t-0 sm:border-l" : ""
              }`}
            >
              <dd className="display order-1 text-[clamp(1.5rem,2.6vw,2.2rem)] tabular-nums">{r.v}</dd>
              <dt className="label order-2">{r.k}</dt>
            </div>
          ))}
        </dl>
       </div>
        <Portrait />
      </div>

      <p className="cue label absolute bottom-7 left-1/2 hidden -translate-x-1/2 whitespace-nowrap sm:block" aria-hidden="true">
        scroll to run the forward pass ↓
      </p>
    </section>
  );
}

function Flow({ steps, first }: { steps: string[]; first: string }) {
  return (
    <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-2" aria-label="How it works">
      {steps.map((s, i) => (
        <li key={s} className="flex items-center gap-1.5">
          <span
            className={`rounded-md border px-2 py-1 font-mono text-[0.68rem] ${
              i === 0 ? first : "border-line text-ink/85"
            }`}
          >
            {s}
          </span>
          {i < steps.length - 1 && (
            <span className="font-mono text-xs text-muted" aria-hidden="true">
              →
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}

const ACCENTS = {
  signal: { text: "text-signal", bg: "bg-signal", btn: "btn-signal", border: "border-signal/60 text-signal", hex: "#c4f25b" },
  founder: { text: "text-founder", bg: "bg-founder", btn: "btn-founder", border: "border-founder/60 text-founder", hex: "#ff8a5c" },
  freelance: { text: "text-cool", bg: "bg-cool", btn: "btn-cool", border: "border-cool/60 text-cool", hex: "#6ad7ff" },
} as const;

function ProjectLayer({ p }: { p: Project }) {
  const ac = ACCENTS[p.accent];
  const accentText = ac.text;
  const accentHex = ac.hex;

  return (
    <section id={p.id} data-depth={p.depth} aria-labelledby={`${p.id}-title`} className="flex min-h-[100svh] items-center py-24">
      <div className="shell grid items-center gap-6 lg:grid-cols-2 lg:gap-24">
        <ShotFrame src={p.shot.src} alt={p.shot.alt} url={p.url} accent={accentHex} crop={p.shot.crop} className="lg:hidden" />

        <article data-solid className={`glass flex flex-col gap-6 p-6 md:p-9 ${p.side === -1 ? "lg:col-start-2" : ""}`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <LayerTag depth={p.depth} />
            <span className={`chip !border-current ${accentText}`}>{p.badge}</span>
          </div>

          <div className="flex flex-col gap-3">
            <p className={`text-sm font-semibold ${accentText}`}>{p.kind}</p>
            <h2 id={`${p.id}-title`} className="display text-[clamp(1.75rem,3vw,2.6rem)]">
              {p.title}
            </h2>
            <p className="text-ink/75">{p.summary}</p>
          </div>

          <Flow steps={p.flow} first={ac.border} />

          <ul className="flex flex-col gap-2.5 text-[0.95rem]">
            {p.built.map((b) => (
              <li key={b} className="flex gap-3">
                <span className={`mt-[0.6em] size-1.5 shrink-0 rotate-45 ${ac.bg}`} aria-hidden="true" />
                <span className="text-ink/85">{b}</span>
              </li>
            ))}
          </ul>

          <dl className="grid grid-cols-3 gap-4 border-t border-line pt-5">
            {p.metrics.map((m) => (
              <div key={m.k} className="flex flex-col gap-1">
                <dd className="display order-1 text-[clamp(1.15rem,2vw,1.7rem)] tabular-nums">{m.v}</dd>
                <dt className="label order-2 !text-[0.6rem]">{m.k}</dt>
              </div>
            ))}
          </dl>

          <div className="flex flex-col gap-2">
            <p className="label">{p.tagsLabel}</p>
            <ul className="flex flex-wrap gap-1.5">
              {p.tags.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Ext href={p.url} className={`btn ${ac.btn}`}>
              {p.cta}
            </Ext>
            {p.links.map((l) => (
              <Ext key={l.href} href={l.href} className="btn btn-line">
                {l.label}
              </Ext>
            ))}
            {p.note && <span className="text-sm text-muted">{p.note}</span>}
          </div>

          <p className="label hidden lg:block" aria-hidden="true">
            {p.side === 1 ? "→" : "←"} or click the screen to open it live
          </p>
        </article>
      </div>
    </section>
  );
}

function Lab() {
  return (
    <section id="lab" data-depth={depthOf("lab")} className="py-28 md:py-36">
      <div className="shell">
        <SectionHead
          depth={depthOf("lab")}
          title={
            <>
              The lab: models I&apos;ve trained and stacks I&apos;m <span className="text-signal">pushing.</span>
            </>
          }
          intro="Research, classic ML and the infrastructure work behind the agents."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {lab.map((l) => (
            <article key={l.id} data-solid className="glass flex flex-col gap-4 p-6 md:p-7">
              <p className="label">{l.tag}</p>
              <div className="flex flex-col">
                <span className="display text-[2.4rem] text-signal">{l.stat.v}</span>
                <span className="label">{l.stat.k}</span>
              </div>
              <h3 className="font-display text-xl font-bold leading-snug [font-stretch:108%]">{l.title}</h3>
              <p className="text-ink/75">{l.body}</p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-2">
                <ul className="flex flex-wrap gap-1.5">
                  {l.tags.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
                {l.link && (
                  <Ext href={l.link.href} className="text-sm font-semibold text-signal hover:underline">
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

function Method() {
  return (
    <section id="method" data-depth={depthOf("method")} className="py-28 md:py-36">
      <div className="shell">
        <SectionHead
          depth={depthOf("method")}
          title={
            <>
              How a project goes from idea to <span className="text-signal">production.</span>
            </>
          }
          intro="Clear scope up front, working software every week, and numbers before launch."
        />
        <ol data-solid className="glass grid gap-px overflow-hidden md:grid-cols-5">
          {process.map((s, i) => (
            <li key={s.title} className={`flex flex-col gap-2 p-6 ${i ? "border-t border-line md:border-l md:border-t-0" : ""}`}>
              <span className="font-mono text-xs text-signal">epoch_{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-display text-lg font-bold [font-stretch:108%]">{s.title}</h3>
              <p className="text-[0.95rem] text-ink/70">{s.body}</p>
            </li>
          ))}
        </ol>
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {principles.map((p) => (
            <li key={p.title} data-solid className="glass flex flex-col gap-2 p-6">
              <h3 className="font-display text-lg font-bold [font-stretch:108%]">{p.title}.</h3>
              <p className="text-ink/70">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Stack() {
  return (
    <section id="stack" data-depth={depthOf("stack")} className="py-28 md:py-36">
      <div className="shell">
        <SectionHead
          depth={depthOf("stack")}
          title={
            <>
              Skills for <span className="text-signal">production AI</span>
            </>
          }
          intro="What I bring to an AI team: agents that do real work, systems designed to stay fast and correct, and the full stack around them. Each one is backed by live work on this page."
        />

        <div className="grid gap-4 lg:grid-cols-3">
          {competencies.map((c) => (
            <article key={c.no} data-solid className="glass flex flex-col gap-4 p-6 md:p-7">
              <span className="label !text-signal">{c.no} // core</span>
              <h3 className="display text-[clamp(1.5rem,2.4vw,2rem)] !leading-[1.05]">{c.title}</h3>
              <p className="text-ink/75">{c.body}</p>
              <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-line pt-4">
                <span className="label">Proven in</span>
                {c.proof.map((p) => (
                  <a key={p.href + p.label} href={p.href} className="chip !text-ink/90 transition-colors hover:!border-signal hover:!text-signal">
                    {p.label}
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>

        <h3 className="label mb-4 mt-14">Toolkit, grouped by what it&apos;s for</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s) => (
            <div key={s.group} data-solid className="glass flex flex-col gap-4 p-6">
              <h4 className="font-display text-lg font-bold [font-stretch:108%]">{s.group}</h4>
              <ul className="flex flex-wrap gap-1.5">
                {s.items.map((i) => (
                  <li key={i} className="chip !text-ink/90">
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" data-depth={depthOf("about")} className="py-28 md:py-36">
      <div className="shell grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-16">
        <div className="flex flex-col gap-8">
          <SectionHead
            depth={depthOf("about")}
            title={
              <>
                I care about what happens <span className="text-signal">after the demo.</span>
              </>
            }
          />
          <div className="-mt-6 flex max-w-[64ch] flex-col gap-5 text-lg md:-mt-10">
            <p className="text-ink/85">
              I&apos;m an AI engineer from Lucknow, India. I build production AI at Swaran Soft, and I&apos;m building
              InfluPort, my own startup, from end to end.
            </p>
            <p className="text-ink/70">
              A demo only has to work once. A business system has to work on the thousandth call. Does the assistant say
              &quot;I don&apos;t know&quot; when it should? How long does the caller wait? What happens when a tool fails
              overnight? I measure those things, and the numbers on this site come from that work.
            </p>
          </div>

          <ol className="flex flex-col gap-3">
            {experience.map((e) => (
              <li key={e.title} data-solid className="glass grid gap-2 p-6 md:grid-cols-[150px_minmax(0,1fr)] md:gap-6">
                <p className="font-mono text-xs text-muted md:pt-1">{e.when}</p>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-lg font-bold leading-snug [font-stretch:108%]">
                    {e.title} <span className="font-sans font-medium text-muted [font-stretch:100%]">· {e.org}</span>
                  </h3>
                  <p className="text-[0.95rem] text-ink/75">
                    {e.body}{" "}
                    {e.href && (
                      <a href={e.href} className="whitespace-nowrap font-semibold text-signal hover:underline">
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
                      className="group mt-2 flex max-w-[460px] items-center gap-4 rounded-xl border border-line bg-bg/50 p-2.5 pr-4 transition-colors hover:border-signal/60"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={e.credential.thumb}
                        alt={e.credential.alt}
                        width={600}
                        height={392}
                        loading="lazy"
                        className="w-32 shrink-0 rounded-md border border-line object-cover md:w-40"
                      />
                      <span className="flex flex-col gap-1">
                        <span className="text-sm font-semibold">B.Tech degree, First Division</span>
                        <span className="label !text-[0.6rem]">{e.credential.caption}</span>
                        <span className="text-sm font-semibold text-signal group-hover:underline">View full certificate ↗</span>
                      </span>
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>

        <aside data-solid className="glass flex flex-col gap-6 self-start p-6 md:p-8 lg:sticky lg:top-24">
          <div className="flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={site.avatar} alt="" width={64} height={64} className="size-16 rounded-2xl border border-signal/40 object-cover" />
            <div>
              <p className="font-display text-lg font-bold [font-stretch:110%]">{site.name}</p>
              <p className="label">AI Engineer · Founder, InfluPort</p>
            </div>
          </div>
          <dl className="flex flex-col">
            {quickFacts.map((f) => (
              <div key={f.k} className="grid gap-1 border-t border-line py-3 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-4">
                <dt className="label pt-0.5">{f.k}</dt>
                <dd className="text-[0.95rem]">{f.v}</dd>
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
    <section id="contact" data-depth={depthOf("contact")} className="py-28 md:py-36">
      <div className="shell grid items-start gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
        <div className="flex flex-col gap-6">
          <LayerTag depth={depthOf("contact")} />
          <h2 className="display text-[clamp(2.8rem,7vw,5.6rem)] !leading-[0.95]">
            Let&apos;s build <span className="text-signal">together.</span>
          </h2>
          <p className="max-w-[50ch] text-lg text-ink/75">
            Hiring an AI engineer, or need an AI product built? I&apos;m open to full-time roles and freelance work:
            AI agents, knowledge assistants, voice AI, or a prototype that needs to become reliable. Send a few lines
            and I&apos;ll reply within one working day.
          </p>

          <div data-solid className="glass flex flex-col px-6 py-2">
            <div className="flex flex-wrap items-center justify-between gap-3 py-4">
              <div className="flex min-w-0 flex-col">
                <span className="label">Email</span>
                <span className="select-all break-all font-semibold">{site.email}</span>
              </div>
              <CopyButton text={site.email} />
            </div>
            <div className="flex flex-col border-t border-line py-4">
              <span className="label">WhatsApp / phone</span>
              <Ext href={site.whatsapp} className="font-semibold hover:text-signal">
                {site.phoneDisplay}
              </Ext>
            </div>
            <div className="grid grid-cols-2 border-t border-line py-4">
              <div className="flex flex-col">
                <span className="label">LinkedIn</span>
                <Ext href={site.linkedin} className="font-semibold hover:text-signal">
                  shahnawazakhtarfatmee
                </Ext>
              </div>
              <div className="flex flex-col">
                <span className="label">GitHub</span>
                <Ext href={site.github} className="font-semibold hover:text-signal">
                  Shahnawazfatmi
                </Ext>
              </div>
            </div>
          </div>
          <p className="text-sm text-muted">
            Based in {site.location}, {site.timezone}. I work with teams in the UK, US and India, with calls in your
            morning or evening.
          </p>
        </div>

        <div data-solid>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <LayerRail />
      <Experience>
        <main id="main">
          <Hero />
          <div id="work">
            {projects.map((p) => (
              <ProjectLayer key={p.id} p={p} />
            ))}
          </div>
          <Lab />
          <Method />
          <Stack />
          <About />
          <Contact />
        </main>
        <SiteFooter />
      </Experience>
    </>
  );
}
