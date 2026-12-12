"use client";

import { useEffect, useState } from "react";
import { readDepth } from "@/lib/journey";

/** The index of the layer (section) the visitor is currently in. */
export function useLayer() {
  const [layer, setLayer] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setLayer(Math.round(readDepth())));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return layer;
}
