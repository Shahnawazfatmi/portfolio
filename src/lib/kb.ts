// The knowledge base behind "Ask my AI". Every answer is built from content.ts, so the
// assistant can only say what the site says. Retrieval is keyword scoring in the browser.

import { approach, availability, competencies, experience, lab, projects, site, skills } from "./content";

export type Entry = {
  id: string;
  title: string;
  /** Words a visitor might use for this topic (scored higher than words in the answer). */
  keys: string[];
  answer: string;
  href?: string;
  cta?: string;
};

const proj = (id: string) => projects.find((p) => p.id === id)!;
const nums = (id: string) =>
  proj(id)
    .metrics.map((m) => `${m.v} ${m.k}`)
    .join(", ");
const projectEntry = (id: string, keys: string[]): Entry => {
  const p = proj(id);
  return {
    id,
    title: p.short,
    keys,
    answer: `${p.summary} Key numbers: ${nums(id)}.`,
    href: `/projects/#${id}`,
    cta: "See the project",
  };
};

const degree = experience.find((e) => e.credential)!;

export const kb: Entry[] = [
  {
    id: "intro",
    title: "Who he is",
    keys: ["who", "about", "shahnawaz", "fatmee", "introduce", "summary", "background", "profile", "where", "location", "based", "live", "city", "gurugram", "patna", "bihar"],
    answer: `Shahnawaz Akhtar Fatmee is an AI engineer from Patna, Bihar, now based in Gurugram. He builds production AI at Swaran Soft and is the founder of InfluPort. He focuses on AI agents, RAG systems and voice AI that are secure, fast and cost-efficient.`,
    href: "/#about",
    cta: "About him",
  },
  {
    id: "hire",
    title: "Open to work",
    keys: ["hire", "hiring", "job", "role", "roles", "available", "availability", "open", "position", "opportunity", "join", "remote", "fulltime", "full", "time", "recruit", "recruiter", "freelance", "contract"],
    answer: `Yes. He's available for full-time AI roles: ${availability.roles.join(", ")}. He's based in ${site.location}, works with remote teams, and also takes on select freelance builds. The quickest way to reach him is ${site.email}.`,
    href: "/#contact",
    cta: "Contact him",
  },
  {
    id: "projects",
    title: "What he has shipped",
    keys: ["projects", "project", "built", "build", "shipped", "ship", "portfolio", "work", "examples", "showcase", "made", "live", "demo"],
    answer: `Six projects, five of them live: ${projects.map((p) => p.short.replace(/\.$/, "")).join("; ")}. Each one opens live from the projects page.`,
    href: "/projects/",
    cta: "All projects",
  },
  projectEntry("voice", ["voice", "phone", "call", "calls", "telephony", "speech", "appointment", "booking", "pipecat", "exotel", "sarvam", "consiva"]),
  projectEntry("rag", ["rag", "retrieval", "document", "documents", "compliance", "dpdp", "citations", "cite", "sources", "chatbot", "assistant", "knowledge", "embedding", "chroma"]),
  projectEntry("fatmee", ["fatmee", "tars", "agent", "agents", "agentic", "autonomous", "planner", "mcp", "tools", "approval", "coworker"]),
  projectEntry("workbench", ["gignaati", "workbench", "microsoft", "store", "desktop", "multi", "multiagent", "ollama", "contributor"]),
  projectEntry("influport", ["influport", "startup", "founder", "company", "business", "creator", "creators", "influencer", "media", "kit", "razorpay"]),
  projectEntry("freelance", ["freelance", "website", "client", "b2b", "lead", "leads", "supplier", "innovations", "demandify"]),
  {
    id: "approach",
    title: "Secure, fast and cost-efficient AI",
    keys: ["cost", "costs", "cheap", "expensive", "price", "latency", "fast", "speed", "slow", "security", "secure", "private", "privacy", "self", "hosted", "host", "selfhosted", "local", "qwen", "open", "weight", "finetune", "fine", "tune", "tuning", "gpu", "gb10", "nvidia", "api", "apis", "gpt", "grok", "openai", "server", "servers", "token", "tokens", "approach"],
    answer: `Calling GPT or Grok for every request is fine for a prototype, but at scale it gets expensive, sends data to a third party and adds a network round-trip to every answer. Where it pays off, he fine-tunes open models such as Qwen and deploys them on his team's own servers. ${approach.pillars.map((p) => `${p.title}: ${p.lead.replace(/\.$/, "")}.`).join(" ")}`,
    href: "/#approach",
    cta: "His approach",
  },
  {
    id: "skills",
    title: "Skills and stack",
    keys: ["skills", "skill", "stack", "tech", "technology", "tools", "language", "languages", "framework", "frameworks", "python", "langgraph", "langchain", "fastapi", "react", "nextjs", "next", "pytorch", "typescript", "know", "expertise", "good"],
    answer: `His three strengths: ${competencies.map((c) => c.title).join(", ")}. Tools he uses in production include ${skills
      .flatMap((s) => s.items)
      .slice(0, 18)
      .join(", ")}.`,
    href: "/#stack",
    cta: "All skills",
  },
  {
    id: "experience",
    title: "Experience",
    keys: ["experience", "company", "companies", "worked", "working", "swaran", "current", "currently", "career", "history", "intern", "internship", "employer"],
    answer: experience
      .filter((e) => !e.credential)
      .map((e) => `${e.title} at ${e.org} (${e.when}): ${e.body}`)
      .join(" "),
    href: "/#about",
    cta: "Experience",
  },
  {
    id: "education",
    title: "Education",
    keys: ["education", "degree", "btech", "college", "university", "integral", "study", "studied", "graduate", "graduated", "qualification", "certificate"],
    answer: `${degree.title}, ${degree.org} (${degree.when}). ${degree.body}`,
    href: "/#degree",
    cta: "View the degree",
  },
  {
    id: "research",
    title: "Research and ML",
    keys: ["research", "paper", "published", "bert", "emotion", "kidney", "ckd", "healthcare", "medical", "movie", "recommender", "recommendation", "ml", "machine", "learning", "model", "models", "trained", "nlp"],
    answer: lab.map((l) => `${l.title}: ${l.body}`).join(" "),
    href: "/projects/#lab",
    cta: "Research",
  },
  {
    id: "contact",
    title: "Contact",
    keys: ["contact", "email", "mail", "phone", "number", "whatsapp", "linkedin", "github", "reach", "message", "talk", "connect"],
    answer: `Email ${site.email}, or WhatsApp ${site.phoneDisplay}. He's also on LinkedIn and GitHub (Shahnawazfatmi), and replies within one working day.`,
    href: "/#contact",
    cta: "Contact form",
  },
  {
    id: "resume",
    title: "Résumé",
    keys: ["resume", "cv", "pdf", "download"],
    answer: `You can download his résumé as a PDF.`,
    href: site.resume,
    cta: "Download résumé",
  },
];

export const suggestions = ["What has he shipped?", "Why self-host models?", "Is he open to work?", "What's his stack?", "How do I contact him?"];

/* ------------------------------------------------------------------ retrieval */

const STOP = new Set(
  "a an the is are was were be do does did can could would should will i you he his him me my your of to in on for with and or what whats which who how why when where tell about please any some it its this that there have has had".split(" "),
);

const stem = (w: string) => (w.length > 4 ? w.replace(/(ing|ed|es|s)$/, "") : w);

export function tokens(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w && !STOP.has(w))
    .map(stem);
}

const index = kb.map((e) => ({ e, keys: new Set(e.keys.map(stem)), words: new Set(tokens(`${e.title} ${e.answer}`)) }));

/** The entries that best match a question, best first; empty when nothing fits. */
export function retrieve(question: string) {
  const q = tokens(question);
  return index
    .map(({ e, keys, words }) => ({ e, score: q.reduce((s, t) => s + (keys.has(t) ? 3 : words.has(t) ? 1 : 0), 0) }))
    .filter((r) => r.score >= 3)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}
