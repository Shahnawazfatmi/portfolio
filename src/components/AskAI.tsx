"use client";

import { useEffect, useRef, useState } from "react";
import { kb, retrieve, suggestions, type Entry } from "@/lib/kb";

type Msg = { role: "user" | "ai"; text: string; done: boolean; sources: Entry[]; ms?: number; miss?: boolean };

const FALLBACK =
  "I can only answer from what's on this site, and I couldn't find that here. Try asking about his projects, skills, self-hosted models, experience or how to contact him.";

/**
 * "Ask my AI": a small retrieval assistant that runs entirely in the browser.
 * It scores the question against the site's knowledge base (src/lib/kb.ts),
 * then streams the best answer back word by word, citing the sections it used.
 */
export default function AskAI() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [q, setQ] = useState("");
  const busy = msgs.some((m) => !m.done);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const timer = useRef<number>(0);

  useEffect(() => {
    if (!open) return;
    input.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [msgs]);

  useEffect(() => () => window.clearInterval(timer.current), []);

  function ask(question: string) {
    const text = question.trim();
    if (!text || busy) return;
    setQ("");

    const t0 = performance.now();
    const hits = retrieve(text);
    const top = hits[0]?.e;
    const answer = top ? top.answer : FALLBACK;
    const sources = top ? hits.map((h) => h.e) : [kb[0], kb[1]];
    const ms = Math.max(1, Math.round(performance.now() - t0));

    setMsgs((m) => [...m, { role: "user", text, done: true, sources: [] }, { role: "ai", text: "", done: false, sources, ms, miss: !top }]);

    const words = answer.split(/(\s+)/);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let i = reduce ? words.length : 0;
    const tick = () => {
      i = Math.min(words.length, i + 2);
      const done = i >= words.length;
      setMsgs((m) => {
        const next = m.slice();
        next[next.length - 1] = { ...next[next.length - 1], text: words.slice(0, i).join(""), done };
        return next;
      });
      if (done) window.clearInterval(timer.current);
    };
    window.clearInterval(timer.current);
    if (reduce) tick();
    else timer.current = window.setInterval(tick, 32);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="ask-ai"
        className={`fixed bottom-4 right-4 z-[60] flex items-center gap-2.5 border-[1.5px] border-ink bg-paper p-2 font-sans text-[0.78rem] font-bold uppercase tracking-[0.12em] shadow-[4px_4px_0_var(--ink)] transition-[translate,box-shadow] hover:-translate-x-px hover:-translate-y-px hover:shadow-[5px_5px_0_var(--ink)] sm:py-2 sm:pl-2 sm:pr-4 md:bottom-6 md:right-6 ${open ? "max-sm:hidden" : ""}`}
      >
        <span className="relative grid size-9 place-items-center bg-ink text-paper sm:size-7" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
            <path d="M12 2.5l1.9 5.6 5.6 1.9-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.9L12 2.5zm6.5 11l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9.9-2.6z" />
          </svg>
          <span className="blink absolute -right-1 -top-1 size-2 rounded-full bg-red" />
        </span>
        <span className="max-sm:sr-only">{open ? "Close" : "Ask my AI"}</span>
      </button>

      {open && (
        <section
          id="ask-ai"
          role="dialog"
          aria-label="Ask my AI about Shahnawaz"
          className="ask-panel fixed inset-x-3 bottom-3 z-[60] flex max-h-[min(640px,calc(100svh-24px))] flex-col overflow-hidden border-[1.5px] border-ink bg-paper shadow-[6px_6px_0_var(--ink)] sm:inset-x-auto sm:bottom-20 sm:right-6 sm:w-[400px] md:bottom-[88px]"
        >
          <header className="flex items-start justify-between gap-4 border-b-[3px] border-double border-ink px-5 py-4">
            <div>
              <p className="head flex items-center gap-2 text-[1.3rem]">
                <span className="blink size-2 rounded-full bg-red" aria-hidden="true" />
                Ask my AI
              </p>
              <p className="caption mt-0.5">Retrieval over this site · runs in your browser · no data sent</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} className="-mr-1 grid size-8 place-items-center border border-transparent text-muted hover:border-ink hover:text-ink" aria-label="Close">
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </header>

          <div ref={log} className="flex min-h-[220px] flex-1 flex-col gap-4 overflow-y-auto px-5 py-5" aria-live="polite">
            <p className="text-[0.98rem] leading-relaxed text-ink-2">
              Hi! I answer questions about Shahnawaz from the content of this site. What would you like to know?
            </p>
            {msgs.map((m, i) =>
              m.role === "user" ? (
                <p key={i} className="ml-auto max-w-[85%] border border-ink bg-paper-2 px-4 py-2.5 font-sans text-[0.9rem]">
                  {m.text}
                </p>
              ) : (
                <div key={i} className="flex flex-col gap-2.5">
                  <p className="label !text-[0.66rem]">
                    {m.miss
                      ? `No matching source found (${m.ms} ms)`
                      : `Retrieved ${m.sources.length} ${m.sources.length === 1 ? "source" : "sources"} in ${m.ms} ms`}
                  </p>
                  <p className="text-[0.98rem] leading-relaxed text-ink">
                    {m.text}
                    {!m.done && <span className="caret" aria-hidden="true" />}
                  </p>
                  {m.done && (
                    <div className="flex flex-wrap gap-2">
                      {m.sources
                        .filter((s) => s.href)
                        .map((s) => (
                          <a
                            key={s.id}
                            href={s.href}
                            onClick={() => setOpen(false)}
                            className="border border-ink px-2.5 py-1 font-sans text-[0.76rem] font-semibold transition-colors hover:bg-ink hover:text-paper"
                          >
                            {s.cta ?? s.title} →
                          </a>
                        ))}
                    </div>
                  )}
                </div>
              ),
            )}
          </div>

          {msgs.length === 0 && (
            <div className="flex flex-wrap gap-2 px-5 pb-4">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => ask(s)}
                  className="border border-ink/40 px-2.5 py-1.5 font-sans text-[0.78rem] text-ink-2 transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(q);
            }}
            className="flex items-center gap-2 border-t border-ink p-3"
          >
            <label htmlFor="ask-input" className="sr-only">
              Your question
            </label>
            <input
              id="ask-input"
              ref={input}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Ask about projects, skills, hiring…"
              autoComplete="off"
              maxLength={200}
              className="min-w-0 flex-1 border border-ink bg-paper-2/50 px-3 py-2.5 text-[0.98rem] outline-none placeholder:italic placeholder:text-muted focus:border-red"
            />
            <button type="submit" disabled={busy || !q.trim()} className="grid size-[46px] shrink-0 place-items-center bg-ink text-paper transition-[opacity,background-color] hover:bg-red disabled:opacity-40" aria-label="Send">
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </form>
        </section>
      )}
    </>
  );
}
