"use client";

import { useEffect, useState } from "react";

/** The time in Gurugram, so visitors abroad know when I'm around. */
export default function LocalTime({ className = "" }: { className?: string }) {
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });
    const update = () => setNow(fmt.format(new Date()));
    update();
    const t = window.setInterval(update, 20_000);
    return () => window.clearInterval(t);
  }, []);

  return (
    <span className={className}>
      Gurugram <span className="tabular-nums text-ink/80">{now ?? "--:--"}</span> IST
    </span>
  );
}
