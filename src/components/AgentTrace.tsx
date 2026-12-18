"use client";

import { useEffect, useState } from "react";

const STEPS = [
  { t: "Caller asks for a Friday slot", d: "speech → text" },
  { t: "Agent plans: find a free slot", d: "plan" },
  { t: "check_calendar()", d: "tool call" },
  { t: "Business rules checked", d: "Python" },
  { t: "Booked and confirmed", d: "done" },
];

/**
 * "Live wire": a typewritten dispatch that replays how the voice agent
 * handles a booking, one line at a time, on a loop. With reduced motion
 * the whole dispatch is shown at once.
 */
export default function AgentTrace() {
  const [n, setN] = useState(STEPS.length);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    setN(0);
    const id = window.setInterval(() => {
      i = i >= STEPS.length + 2 ? 0 : i + 1; // hold the finished dispatch, then replay
      setN(Math.min(i, STEPS.length));
    }, 1150);
    return () => window.clearInterval(id);
  }, []);

  return (
    <figure className="box p-4" aria-label="How the voice agent books an appointment">
      <figcaption className="mb-3 flex items-center justify-between border-b border-ink pb-2">
        <span className="kicker flex items-center gap-2 text-red">
          <span className="blink size-1.5 rounded-full bg-red" aria-hidden="true" />
          Live wire
        </span>
        <span className="label !text-[0.68rem]">Voice agent · booking</span>
      </figcaption>
      <ol className="flex flex-col gap-1.5 font-mono text-[0.8rem] leading-snug">
        {STEPS.map((s, i) => {
          const state = i < n ? "done" : i === n ? "now" : "next";
          return (
            <li key={s.t} className={`flex gap-2 transition-opacity duration-300 ${state === "next" ? "opacity-25" : ""}`}>
              <span className="w-4 shrink-0 text-center" aria-hidden="true">
                {state === "done" ? "✓" : state === "now" ? <span className="spin inline-block">◐</span> : "·"}
              </span>
              <span className="min-w-0 flex-1">
                {s.t}
                <span className="block text-[0.7rem] text-muted">{s.d}</span>
              </span>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
