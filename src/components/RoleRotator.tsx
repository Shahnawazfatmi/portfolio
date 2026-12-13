"use client";

import { useEffect, useState } from "react";

/**
 * Types a role, holds it, deletes it, and types the next one.
 * With reduced motion it swaps whole words instead. Screen readers get the
 * full list from the heading's sr-only text, so this is aria-hidden.
 */
export default function RoleRotator({ roles }: { roles: string[] }) {
  const [text, setText] = useState(roles[0]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let idx = 0;
    let len = roles[0].length;
    let mode: "hold" | "delete" | "type" = "hold";
    let timer = 0;

    const tick = () => {
      if (reduce) {
        idx = (idx + 1) % roles.length;
        setText(roles[idx]);
        timer = window.setTimeout(tick, 2800);
        return;
      }
      if (mode === "hold") {
        mode = "delete";
        timer = window.setTimeout(tick, 2200);
        return;
      }
      if (mode === "delete") {
        len -= 1;
        setText(roles[idx].slice(0, len));
        if (len === 0) {
          idx = (idx + 1) % roles.length;
          mode = "type";
        }
        timer = window.setTimeout(tick, 35);
        return;
      }
      len += 1;
      setText(roles[idx].slice(0, len));
      if (len === roles[idx].length) mode = "hold";
      timer = window.setTimeout(tick, 75);
    };

    timer = window.setTimeout(tick, reduce ? 2800 : 600);
    return () => window.clearTimeout(timer);
  }, [roles]);

  return (
    <span aria-hidden="true" className="whitespace-nowrap">
      <span className="text-signal">{text || "​"}</span>
      <span className="caret" />
    </span>
  );
}
