"use client";

import { useEffect, useState } from "react";

/**
 * Cycles through the roles: the current one lifts away and the next rises in.
 * With reduced motion it swaps without movement. Screen readers get the full
 * list from the heading's sr-only text, so this is aria-hidden.
 */
export default function RoleRotator({ roles }: { roles: string[] }) {
  const [i, setI] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let swap = 0;
    const tick = window.setInterval(() => {
      setLeaving(true);
      swap = window.setTimeout(() => {
        setI((n) => (n + 1) % roles.length);
        setLeaving(false);
      }, 330);
    }, 2800);
    return () => {
      window.clearInterval(tick);
      window.clearTimeout(swap);
    };
  }, [roles.length]);

  return (
    <span aria-hidden="true">
      <span key={i} className={`role ${leaving ? "out" : "in"}`}>
        {roles[i]}
      </span>
    </span>
  );
}
