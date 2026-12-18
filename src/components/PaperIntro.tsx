"use client";

import { useEffect, useRef, useState } from "react";
import { availability, paper, projects, site } from "@/lib/content";

type Phase = "closed" | "opening" | "zoom" | "done";

/**
 * Runs before the page paints and decides whether the folded paper is shown:
 * only on the front page, on a fresh visit or a reload, with no #section in
 * the URL, and never with reduced motion. Coming back from /projects skips it.
 * Without JavaScript the intro never appears.
 */
const GATE = String.raw`(function(){try{var d=document.documentElement,l=location;if(matchMedia("(prefers-reduced-motion: reduce)").matches||l.hash||!/^\/(index\.html)?$/.test(l.pathname))return;var n=(performance.getEntriesByType("navigation")[0]||{}).type,r=document.referrer,same=false;try{same=!!r&&new URL(r).origin===l.origin}catch(e){}if(n==="back_forward"||(same&&n!=="reload"))return;d.setAttribute("data-intro","show")}catch(e){}})();`;

/** Times (ms) from the first click or scroll. */
const ZOOM_AT = 1700;
const DONE_AT = 2450;

/**
 * The opening: the front page lies folded on a desk. A click, scroll, swipe
 * or key press unfolds the bottom half, then the paper zooms in and fades
 * away to the live front page underneath.
 */
export default function PaperIntro() {
  const [phase, setPhase] = useState<Phase>("closed");
  const btn = useRef<HTMLButtonElement>(null);
  const openRef = useRef<() => void>(() => {});

  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.intro !== "show") {
      setPhase("done");
      return;
    }
    btn.current?.focus({ preventScroll: true });

    const timers: number[] = [];
    let opened = false;
    let y0 = 0;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (Math.abs(e.deltaY) > 1) open();
    };
    const onTouchStart = (e: TouchEvent) => {
      y0 = e.touches[0].clientY;
    };
    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      if (Math.abs(e.touches[0].clientY - y0) > 20) open();
    };
    const onKey = (e: KeyboardEvent) => {
      if (["Enter", " ", "Spacebar", "ArrowDown", "PageDown", "Escape"].includes(e.key)) {
        e.preventDefault();
        open();
      }
    };
    const detach = () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKey);
    };

    function open() {
      if (opened) return;
      opened = true;
      setPhase("opening");
      timers.push(
        window.setTimeout(() => {
          window.scrollTo(0, 0);
          html.dataset.intro = "reveal"; // the page's own entrance animations start now
          setPhase("zoom");
        }, ZOOM_AT),
        window.setTimeout(() => {
          html.dataset.intro = "done";
          detach();
          setPhase("done");
        }, DONE_AT),
      );
    }
    openRef.current = open;

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKey);
    return () => {
      detach();
      timers.forEach(window.clearTimeout);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: GATE }} />
      <div className="paper-intro" data-phase={phase} role="dialog" aria-modal="true" aria-label={`${paper.name}, today's edition`} onClick={() => openRef.current()}>
        <div className="pi-stage">
          <div className="pi-float">
            <div className="pi-paper">
              <div className="pi-shadow" aria-hidden="true" />

              {/* above the fold */}
              <div className="pi-half pi-top" aria-hidden="true">
                <div className="pi-face flex flex-col px-[4.5cqw] pt-[3.4cqw]">
                  <div className="flex justify-between pb-[1.2cqw] font-sans text-[1.45cqw] uppercase tracking-[0.12em] text-muted">
                    <span>Vol. I · Gurugram Edition</span>
                    <span>Price: one interview</span>
                  </div>
                  <div className="border-t border-ink" />
                  <p className="masthead py-[2cqw] text-center text-[10.4cqw]">{paper.name}</p>
                  <p className="deck pb-[1.5cqw] text-center text-[1.9cqw]">
                    {paper.motto} · the portfolio of {site.name}
                  </p>
                  <div className="border-t-4 border-double border-ink" />
                  <div className="flex justify-center gap-[3.4cqw] border-b border-ink py-[1cqw] font-sans text-[1.35cqw] font-bold uppercase tracking-[0.16em] text-ink-2">
                    <span>Front page</span>
                    <span>Projects</span>
                    <span>Approach</span>
                    <span>Skills</span>
                    <span>Contact</span>
                  </div>
                  <p className="kicker mt-[2.8cqw] !text-[1.5cqw] text-red">Exclusive · Available for hire</p>
                  <p className="headline mt-[1.1cqw] text-[5.5cqw]">AI Engineer Ships Voice Agents, RAG and Agentic Systems to Production</p>
                  <p className="deck mt-[1.8cqw] text-[2.25cqw]">{availability.pitch}</p>
                </div>
              </div>

              {/* below the fold: folded behind, it swings down when opened */}
              <div className="pi-half pi-bottom" aria-hidden="true">
                <div className="pi-face pi-front px-[4.5cqw] pt-[2.6cqw]">
                  <div className="border-t border-hair pt-[2.4cqw]">
                    <div className="grid grid-cols-[1fr_1.15fr_1fr] gap-[3cqw]">
                      <figure>
                        <div className="halftone aspect-[4/5]">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={site.portrait} alt="" width={1003} height={1254} className="h-full object-cover" />
                        </div>
                        <p className="caption mt-[1cqw] !text-[1.3cqw]">
                          <b>{site.name}</b>, AI engineer and founder of InfluPort.
                        </p>
                      </figure>
                      <div className="copy !text-[1.85cqw] !leading-[1.5]">
                        <p className="dropcap">
                          <span className="dateline">GURUGRAM —</span> Shahnawaz Akhtar Fatmee, an AI engineer from Patna,
                          Bihar, builds production AI at Swaran Soft and is the founder of InfluPort.
                        </p>
                        <p>A demo only has to work once; a real system has to work on the thousandth call.</p>
                        <p>He measures latency, grounding and cost, and ships agents, RAG and voice AI to production.</p>
                      </div>
                      <div className="box self-start p-[2cqw]">
                        <p className="kicker !text-[1.3cqw] text-red">Classified</p>
                        <p className="head border-b border-ink pb-[1cqw] text-[2.5cqw] uppercase">Position wanted</p>
                        <ul className="head mt-[1.2cqw] flex flex-col gap-[0.6cqw] text-[1.75cqw] leading-snug">
                          {availability.roles.map((r) => (
                            <li key={r}>{r}</li>
                          ))}
                        </ul>
                        <p className="mt-[1.6cqw] bg-ink py-[1cqw] text-center font-sans text-[1.3cqw] font-bold uppercase tracking-[0.12em] text-paper">Hire me</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-[2.6cqw] border-t-4 border-double border-ink pt-[1.6cqw]">
                    <p className="kicker !text-[1.3cqw]">Inside this edition</p>
                    <div className="mt-[1.2cqw] grid grid-cols-3 gap-[3cqw]">
                      {projects.slice(0, 3).map((p, i) => (
                        <div key={p.id} className="border-t border-hair pt-[1cqw]">
                          <p className="kicker !text-[1.2cqw] text-red">
                            B{i + 1} · {p.label}
                          </p>
                          <p className="head mt-[0.6cqw] text-[2.1cqw] leading-snug">{p.short}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <span className="pi-shade" />
                </div>
                <div className="pi-face pi-back" />
              </div>
            </div>
          </div>
        </div>

        <button ref={btn} type="button" className="pi-hint" onClick={(e) => (e.stopPropagation(), openRef.current())}>
          <span className="hidden sm:inline">Click or scroll to open today&apos;s edition</span>
          <span className="sm:hidden">Tap or swipe to open</span>
          <svg viewBox="0 0 24 24" className="pi-bounce size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" aria-hidden="true">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
      </div>
    </>
  );
}
