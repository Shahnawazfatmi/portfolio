"use client";

import { useState } from "react";

export default function CopyButton({ text }: { text: string }) {
  const [label, setLabel] = useState("Copy");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setLabel("Copied");
    } catch {
      setLabel("Press Ctrl+C");
    }
    setTimeout(() => setLabel("Copy"), 1800);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="rounded-full border border-line px-3 py-1 font-mono text-[0.7rem] text-ink transition-colors hover:border-ink"
    >
      {label}
    </button>
  );
}
