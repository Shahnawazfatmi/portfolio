"use client";

import { useEffect, useRef } from "react";
import { SHOT_ASPECT, composeShot, loadImage } from "@/lib/shot";

/** Flat version of a 3D screen, for phones and tablets: the same framed screenshot, as a link. */
export default function ShotFrame({
  src,
  alt,
  url,
  accent,
  crop,
  className = "",
}: {
  src: string;
  alt: string;
  url: string;
  accent: string;
  crop?: [number, number, number, number];
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let alive = true;
    loadImage(src)
      .then((img) => alive && ref.current && composeShot(img, { url, accent, crop }, ref.current))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [src, url, accent, crop]);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`shot-reveal block overflow-hidden rounded-xl border border-line bg-surface shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] ${className}`}
      style={{ aspectRatio: String(SHOT_ASPECT) }}
    >
      <canvas ref={ref} role="img" aria-label={`${alt}. Opens the live site.`} className="h-full w-full" />
    </a>
  );
}
