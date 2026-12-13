import Ext from "@/components/Ext";
import ShotFrame from "@/components/ShotFrame";
import type { Layer, Project } from "@/lib/content";

/** "layer_03 // skills": where a section sits in the page's forward pass. */
export function LayerTag({ layers, depth, className = "" }: { layers: Layer[]; depth: number; className?: string }) {
  const name = layers.find((l) => l.depth === depth)?.name ?? "";
  return (
    <p className={`label ${className}`}>
      <span className="text-signal">layer_{String(depth).padStart(2, "0")}</span> // {name}
    </p>
  );
}

export function SectionHead({
  layers,
  depth,
  title,
  intro,
}: {
  layers: Layer[];
  depth: number;
  title: React.ReactNode;
  intro?: string;
}) {
  return (
    <header className="mb-14 flex max-w-[720px] flex-col gap-4 md:mb-20">
      <LayerTag layers={layers} depth={depth} />
      <h2 className="display text-[clamp(1.9rem,3.6vw,3rem)]">{title}</h2>
      {intro && <p className="max-w-[60ch] text-lg leading-relaxed text-ink/65">{intro}</p>}
    </header>
  );
}

export const ACCENTS = {
  signal: { text: "text-signal", bg: "bg-signal", btn: "btn-signal", hex: "#c4f25b" },
  founder: { text: "text-founder", bg: "bg-founder", btn: "btn-founder", hex: "#ff8a5c" },
  freelance: { text: "text-cool", bg: "bg-cool", btn: "btn-cool", hex: "#6ad7ff" },
} as const;

/**
 * One project as a full-screen layer. On wide screens the 3D scene draws the
 * project's clickable screen beside this card; below 1024px a flat framed
 * screenshot stands in.
 */
export function ProjectLayer({ p, layers }: { p: Project; layers: Layer[] }) {
  const ac = ACCENTS[p.accent];

  return (
    <section id={p.id} data-depth={p.depth} aria-labelledby={`${p.id}-title`} className="flex min-h-[100svh] items-center py-28">
      <div className="shell grid items-center gap-8 lg:grid-cols-2 lg:gap-24">
        <ShotFrame src={p.shot.src} alt={p.shot.alt} url={p.url} accent={ac.hex} crop={p.shot.crop} className="lg:hidden" />

        <article data-solid className={`glass reveal flex flex-col gap-7 p-7 md:p-10 ${p.side === -1 ? "lg:col-start-2" : ""}`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <LayerTag layers={layers} depth={p.depth} />
            <span className={`text-xs font-medium ${ac.text}`}>{p.badge}</span>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-sm text-muted">{p.kind}</p>
            <h2 id={`${p.id}-title`} className="display text-[clamp(1.55rem,2.4vw,2.1rem)] !leading-[1.18]">
              {p.title}
            </h2>
            <p className="leading-relaxed text-ink/65">{p.summary}</p>
          </div>

          <dl className="grid grid-cols-3 gap-4 border-y border-line py-5">
            {p.metrics.map((m) => (
              <div key={m.k} className="flex flex-col gap-1">
                <dd className="display order-1 text-[clamp(1.1rem,1.8vw,1.5rem)] tabular-nums">{m.v}</dd>
                <dt className="order-2 text-xs leading-snug text-muted">{m.k}</dt>
              </div>
            ))}
          </dl>

          <details className="group">
            <summary className="flex cursor-pointer items-center gap-2 text-sm font-medium text-ink/75 hover:text-ink">
              <span className="inline-block transition-transform group-open:rotate-90" aria-hidden="true">
                ›
              </span>
              How it&apos;s built
            </summary>
            <div className="flex flex-col gap-5 pt-5">
              <p className="font-mono text-[0.7rem] leading-relaxed text-muted">{p.flow.join("  →  ")}</p>
              <ul className="flex flex-col gap-2.5 text-[0.95rem]">
                {p.built.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className={`mt-[0.6em] size-1.5 shrink-0 rounded-full ${ac.bg}`} aria-hidden="true" />
                    <span className="leading-relaxed text-ink/75">{b}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-muted">
                <span className="text-ink/80">{p.tagsLabel}:</span> {p.tags.join(" · ")}
              </p>
            </div>
          </details>

          <div className="flex flex-wrap items-center gap-3">
            <Ext href={p.url} className={`btn ${ac.btn}`}>
              {p.cta}
            </Ext>
            {p.links.map((l) => (
              <Ext key={l.href} href={l.href} className="btn btn-line">
                {l.label}
              </Ext>
            ))}
          </div>
          {p.note && <p className="-mt-3 text-sm text-muted">{p.note}</p>}
        </article>
      </div>
    </section>
  );
}
