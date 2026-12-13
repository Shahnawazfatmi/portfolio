"use client";

import type { Layer } from "@/lib/content";
import { useLayer } from "./useLayer";

/** A depth gauge on the right edge: one tick per layer, the current one lit. */
export default function LayerRail({ layers }: { layers: Layer[] }) {
  const layer = useLayer();
  return (
    <nav aria-label="Layers" className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 xl:block">
      <ol className="flex flex-col items-end gap-2.5">
        {layers.map((l) => {
          const active = l.depth === layer;
          return (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active ? "location" : undefined}
                className="group flex items-center gap-2.5"
              >
                <span
                  className={`rounded bg-bg/80 px-1.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] transition-opacity ${
                    active ? "text-signal opacity-100" : "text-muted opacity-0 group-hover:opacity-100"
                  }`}
                >
                  {l.name}
                </span>
                <span
                  className={`block h-px transition-all ${active ? "w-7 bg-signal" : "w-3.5 bg-muted/50 group-hover:bg-ink"}`}
                />
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
