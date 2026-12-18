"use client";

import { useEffect, useRef, useState } from "react";
import { nav, paper, site } from "@/lib/content";
import LocalTime from "./LocalTime";

/** "Friday, 18 December 2026" and the day of the year, in India time. */
function useEdition() {
  const [ed, setEd] = useState<{ date: string; no: number } | null>(null);
  useEffect(() => {
    const now = new Date();
    const date = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" }).format(now);
    const ist = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
    const no = Math.floor((ist.getTime() - new Date(ist.getFullYear(), 0, 0).getTime()) / 86_400_000);
    setEd({ date, no });
  }, []);
  return ed;
}

/**
 * The masthead (edition line, paper name, motto) and, under it, a section
 * bar that sticks to the top of the screen and shows a small masthead once
 * the big one has scrolled away. `section` labels pages other than the front page.
 */
export default function SiteHeader({ section }: { section?: string }) {
  const ed = useEdition();
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const sentinel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const io = new IntersectionObserver(([e]) => setStuck(!e.isIntersecting));
    io.observe(sentinel.current!);
    return () => {
      window.removeEventListener("keydown", onKey);
      io.disconnect();
    };
  }, []);

  return (
    <>
      <header className="page pt-[max(14px,env(safe-area-inset-top,0px))]">
        <div className="label flex items-center justify-between gap-4 pb-2.5 !text-[0.7rem] sm:!text-[0.74rem]">
          <span>
            Vol. I · No. {ed?.no ?? "—"} <span className="hidden sm:inline">· {section ?? "Gurugram Edition"}</span>
          </span>
          <span className="hidden md:inline">{ed?.date ?? " "}</span>
          <span>
            <LocalTime />
          </span>
        </div>
        <div className="rule" />
        <a href="/" className="press masthead block py-4 text-center text-[clamp(2.6rem,9.6vw,7.4rem)] sm:py-5" aria-label={`${paper.name}: ${site.name}, home`}>
          {paper.name}
        </a>
        <p className="deck flex items-center justify-center gap-3 pb-3 text-center text-[0.92rem] sm:text-[1.02rem]">
          <span className="hidden h-px w-14 bg-ink/40 sm:block" aria-hidden="true" />
          {paper.motto} · the portfolio of {site.name}
          <span className="hidden h-px w-14 bg-ink/40 sm:block" aria-hidden="true" />
        </p>
      </header>
      <div ref={sentinel} aria-hidden="true" />

      <div className={`sticky top-0 z-50 ${stuck ? "bg-paper/95 shadow-[0_1px_0_var(--ink),0_8px_20px_-14px_rgba(22,19,15,0.5)] backdrop-blur-sm" : ""}`}>
        <div className="page">
          <div className="flex h-12 items-center gap-4 border-y border-ink" style={{ borderTopWidth: stuck ? 0 : 3 }}>
            <a
              href="/"
              className={`masthead shrink-0 text-[1.45rem] transition-[opacity,width] duration-300 ${stuck ? "opacity-100" : "pointer-events-none w-0 overflow-hidden opacity-0"}`}
              tabIndex={stuck ? 0 : -1}
              aria-hidden={!stuck}
            >
              {paper.name}
            </a>
            <nav aria-label="Sections" className="hidden flex-1 md:block">
              <ul className="flex items-center justify-center gap-6 lg:gap-8">
                {nav.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="kicker text-ink-2 transition-colors hover:text-red">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <span className="flex-1 md:hidden" />
            <a href="/#contact" className="btn btn-ink !min-h-0 shrink-0 !px-3.5 !py-1.5 !text-[0.7rem]">
              Hire me
            </a>
            <button
              type="button"
              className="grid size-9 place-items-center border border-ink md:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close sections" : "Open sections"}
              onClick={() => setOpen((o) => !o)}
            >
              <svg viewBox="0 0 24 24" className="size-[18px] fill-none stroke-current" strokeWidth="1.8" strokeLinecap="square" aria-hidden="true">
                {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>
        <nav id="mobile-nav" aria-label="Sections" hidden={!open} className="border-b border-ink bg-paper md:hidden">
          <ul className="page flex flex-col py-2">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setOpen(false)} className="head flex items-center justify-between border-b border-hair py-3.5 text-xl last:border-0">
                  {item.label}
                  <span aria-hidden="true" className="font-sans text-base">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
