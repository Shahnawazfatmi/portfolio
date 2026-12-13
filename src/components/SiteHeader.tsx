"use client";

import { useEffect, useState } from "react";
import { nav, site, type Layer } from "@/lib/content";
import { useLayer } from "./useLayer";

/** `layers` drives the live "layer_03 // skills" readout; leave it out on pages without the 3D journey. */
export default function SiteHeader({ layers = [] }: { layers?: Layer[] }) {
  const [open, setOpen] = useState(false);
  const layer = useLayer();
  const current = layers.find((l) => l.depth === layer) ?? layers[0];
  const minimal = !current;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-bg/55 pt-[env(safe-area-inset-top,0px)] backdrop-blur-xl">
      <div className="shell flex h-16 items-center gap-6">
        <a href="/#top" className="mr-auto flex items-center gap-3" aria-label="Shahnawaz Akhtar Fatmee, back to top">
          <span className="relative size-10 shrink-0 rounded-full p-[2px] [background:conic-gradient(from_210deg,#c4f25b,#6ad7ff,#c4f25b)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={site.avatar} alt="" width={40} height={40} className="size-full rounded-full object-cover" />
            <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-bg bg-signal" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-[0.95rem] font-bold [font-stretch:112%]">Shahnawaz Fatmee</span>
            <span className="label hidden !text-[0.6rem] sm:block">AI Engineer</span>
          </span>
        </a>

        <p className={`label hidden items-center gap-2 ${minimal ? "" : "lg:flex"}`} aria-live="off">
          <span className="pulse-dot inline-block size-1.5 rounded-full bg-signal" aria-hidden="true" />
          layer_{String(current?.depth ?? 0).padStart(2, "0")} <span className="text-ink/80">// {current?.name}</span>
        </p>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="rounded-full px-3.5 py-2 text-sm text-muted transition-colors hover:text-ink">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href="/#contact" className="btn btn-signal !hidden !py-2.5 !text-sm sm:!inline-flex">
          Hire me
        </a>
        <button
          type="button"
          className="grid size-10 place-items-center rounded-full border border-line md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <svg viewBox="0 0 24 24" className="size-[18px] fill-none stroke-current" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
          </svg>
        </button>
      </div>

      <nav id="mobile-nav" aria-label="Main" hidden={!open} className="border-t border-line bg-bg/95 md:hidden">
        <ul className="shell flex flex-col py-2">
          {[...nav, { href: "/#contact", label: "Contact" }].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="display flex items-center justify-between border-b border-line py-4 text-2xl"
              >
                {item.label}
                <span aria-hidden="true" className="text-base text-muted">→</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
