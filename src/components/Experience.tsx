"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { journey, readDepth } from "@/lib/journey";
import type { Project } from "@/lib/content";

const NeuralScene = dynamic(() => import("./three/NeuralScene"), { ssr: false });

/** Puts the 3D network behind the page and feeds it scroll depth and pointer position. */
export default function Experience({
  children,
  screens = [],
  lastDepth,
}: {
  children: ReactNode;
  /** Projects shown as clickable 3D screens on this page. */
  screens?: Project[];
  /** Depth of the page's last section, so the network ends there. */
  lastDepth: number;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [env, setEnv] = useState<{ motion: boolean; dense: boolean } | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnv({ motion: !mq.matches, dense: window.innerWidth >= 768 });
    update();
    mq.addEventListener("change", update);

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        journey.depth = readDepth();
      });
    };
    const onMove = (e: PointerEvent) => {
      journey.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      journey.pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onResize = () => {
      onScroll();
      setEnv((prev) => {
        const dense = window.innerWidth >= 768;
        return prev && prev.dense === dense ? prev : { motion: !mq.matches, dense };
      });
    };

    journey.depth = readDepth();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onMove, { passive: true });
    // Fonts and images change section heights after first paint.
    const ro = new ResizeObserver(onScroll);
    ro.observe(document.body);
    return () => {
      cancelAnimationFrame(raf);
      mq.removeEventListener("change", update);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      ro.disconnect();
    };
  }, []);

  return (
    <div ref={root} className="relative">
      <div className="fixed inset-0 z-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,#0d1710_0%,#05070a_60%)]" />
        {env && <NeuralScene eventSource={root} motion={env.motion} dense={env.dense} screens={screens} lastDepth={lastDepth} />}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(5,7,10,0.85)_100%)]" />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
