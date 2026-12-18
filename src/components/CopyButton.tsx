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
      className="kicker min-h-9 border border-ink px-3 transition-colors hover:bg-ink hover:text-paper"
    >
      {label}
    </button>
  );
}
