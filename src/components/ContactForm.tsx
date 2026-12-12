"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/content";

// Set NEXT_PUBLIC_FORMSPREE_ENDPOINT (e.g. https://formspree.io/f/abcdwxyz) to receive messages directly.
// Without it, the form opens the visitor's email app with the message filled in.
const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

type Status = { kind: "idle" | "error" | "sending" | "sent" | "mail"; text: string };

const inputCls =
  "w-full rounded-xl border border-line bg-bg/70 px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:border-signal focus:outline-2 focus:outline-signal aria-[invalid=true]:border-signal";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle", text: "" });
  const [invalid, setInvalid] = useState<Record<string, boolean>>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const bad = {
      name: !data.name?.trim(),
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email?.trim() ?? ""),
      message: !data.message?.trim(),
    };
    setInvalid(bad);
    if (bad.name || bad.email || bad.message) {
      setStatus({ kind: "error", text: "Add your name, a valid email address and a short message, then send again." });
      const first = (["name", "email", "message"] as const).find((k) => bad[k]);
      if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }

    const subject = `${data.type}: ${data.service} (${data.name.trim()})`;

    if (endpoint) {
      setStatus({ kind: "sending", text: "Sending…" });
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ ...data, _subject: subject }),
        });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        setStatus({ kind: "sent", text: "Thanks, your message was sent. I'll reply within one working day." });
      } catch {
        setStatus({ kind: "error", text: `The message didn't send. Please email me at ${site.email} instead.` });
      }
      return;
    }

    const body = `${data.message.trim()}\n\n---\nName: ${data.name.trim()}\nEmail: ${data.email.trim()}\nAbout: ${data.type}\nArea: ${data.service}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus({
      kind: "mail",
      text: `Your email app should open with this message filled in. If nothing opens, email ${site.email} directly.`,
    });
  }

  return (
    <form onSubmit={onSubmit} noValidate className="glass flex flex-col gap-5 p-6 md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="cf-name" className="text-sm font-semibold">Your name</label>
          <input id="cf-name" name="name" type="text" autoComplete="name" required aria-invalid={invalid.name || undefined} className={inputCls} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="cf-email" className="text-sm font-semibold">Email</label>
          <input id="cf-email" name="email" type="email" autoComplete="email" required aria-invalid={invalid.email || undefined} className={inputCls} />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="cf-type" className="text-sm font-semibold">I&apos;m reaching out about</label>
          <select id="cf-type" name="type" className={inputCls}>
            <option>A freelance project</option>
            <option>A full-time role</option>
            <option>Something else</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="cf-service" className="text-sm font-semibold">Area</label>
          <select id="cf-service" name="service" className={inputCls}>
            <option>Knowledge assistant (RAG)</option>
            <option>Voice AI agent</option>
            <option>Agentic workflow automation</option>
            <option>AI product / MVP build</option>
            <option>Evaluation / hardening</option>
            <option>Not sure yet</option>
          </select>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="cf-msg" className="text-sm font-semibold">What do you need?</label>
        <textarea
          id="cf-msg"
          name="message"
          rows={6}
          required
          aria-invalid={invalid.message || undefined}
          placeholder="For example: a phone agent that books appointments for our 3 clinics, in English and Hindi."
          className={`${inputCls} min-h-[150px] resize-y`}
        />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status.kind === "sending"} className="btn btn-signal disabled:opacity-60">
          {endpoint ? "Send message" : "Write the email"} <span aria-hidden="true">→</span>
        </button>
        <p role="status" aria-live="polite" className={`text-sm ${status.kind === "error" ? "text-signal" : "text-muted"}`}>
          {status.text}
        </p>
      </div>
    </form>
  );
}
