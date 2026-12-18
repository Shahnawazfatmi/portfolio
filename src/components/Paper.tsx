import { Fragment } from "react";
import { paper } from "@/lib/content";

/** The red "Latest" ticker under the masthead. */
export function Ticker() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {paper.ticker.map((t) => (
        <li key={t} className="flex items-center whitespace-nowrap">
          <span className="px-6 font-sans text-[0.86rem] font-medium">{t}</span>
          <span className="size-1.5 bg-red" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="page">
      <div className="flex items-stretch border-b border-ink" aria-label={`Latest: ${paper.ticker.join(". ")}`}>
        <span className="kicker flex shrink-0 items-center gap-2 bg-red px-3 py-2 text-paper">
          <span className="blink size-1.5 rounded-full bg-paper" aria-hidden="true" />
          Latest
        </span>
        <div className="relative flex-1 overflow-hidden py-2">
          <div className="ticker">
            {row(false)}
            {row(true)}
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-paper to-transparent" />
        </div>
      </div>
    </div>
  );
}

/** A section's masthead bar: label on the left, a note on the right. */
export function SectionBar({ label, note, as: Tag = "p" }: { label: string; note?: string; as?: "p" | "h2" }) {
  return (
    <div className="section-bar reveal">
      <Tag className="kicker !text-[0.8rem] text-ink">{label}</Tag>
      {note && <p className="deck text-[0.92rem]">{note}</p>}
    </div>
  );
}

/** A headline printed word by word when the page loads. */
export function InkIn({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="ink-in">
        {words.map((w, i) => (
          <Fragment key={i}>
            <span style={{ "--i": i } as React.CSSProperties}>{w}</span>
            {i < words.length - 1 ? " " : ""}
          </Fragment>
        ))}
      </span>
    </>
  );
}
