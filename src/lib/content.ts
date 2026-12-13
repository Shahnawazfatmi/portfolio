// All text, numbers and links on the site live here.

export const site = {
  name: "Shahnawaz Akhtar Fatmee",
  shortName: "Shahnawaz Fatmee",
  role: "AI Engineer",
  email: "shahnawzak@gmail.com",
  phoneDisplay: "+91 89869 23909",
  whatsapp: "https://wa.me/918986923909",
  linkedin: "https://www.linkedin.com/in/shahnawazakhtarfatmee",
  github: "https://github.com/Shahnawazfatmi",
  huggingface: "https://huggingface.co/fatmee",
  influport: "https://influport.in",
  resume: "/Shahnawaz_Akhtar_Fatmee_Resume.pdf",
  /** Formspree form ID (public: it is visible in the page anyway). Empty = the form opens the visitor's email app. */
  formspree: "maeelgpa",
  portrait: "/me/portrait.jpg",
  avatar: "/me/avatar.webp",
  location: "Lucknow, India",
  timezone: "IST (UTC+5:30)",
};

/**
 * Each page is a forward pass through a neural network. Each section is a layer,
 * and `depth` is how far the 3D camera has flown when that section is centred.
 */
export type Layer = { id: string; depth: number; name: string };

/** Home: a short flight. */
export const homeLayers: Layer[] = [
  { id: "top", depth: 0, name: "input" },
  { id: "approach", depth: 1, name: "approach" },
  { id: "work", depth: 2, name: "projects" },
  { id: "stack", depth: 3, name: "skills" },
  { id: "about", depth: 4, name: "about" },
  { id: "contact", depth: 5, name: "output" },
];

/** /projects: one layer per project, then research. */
export const projectLayers: Layer[] = [
  { id: "top", depth: 0, name: "index" },
  { id: "voice", depth: 1, name: "voice" },
  { id: "rag", depth: 2, name: "retrieval" },
  { id: "fatmee", depth: 3, name: "agents" },
  { id: "workbench", depth: 4, name: "multi-agent" },
  { id: "influport", depth: 5, name: "founder" },
  { id: "freelance", depth: 6, name: "freelance" },
  { id: "lab", depth: 7, name: "research" },
  { id: "hire", depth: 8, name: "output" },
];

export const depthIn = (layers: Layer[], id: string) => layers.find((l) => l.id === id)!.depth;
export const lastDepth = (layers: Layer[]) => layers[layers.length - 1].depth;

export const nav = [
  { href: "/projects/", label: "Projects" },
  { href: "/#stack", label: "Skills" },
  { href: "/#about", label: "About" },
];

/** What I'm open to. Shown in the hero, About and Contact. */
export const availability = {
  /** The hero heading types through these. */
  roles: ["AI Engineer", "Agentic AI Developer", "AI Automation Engineer", "Full-stack AI Engineer"],
  status: "Available for full-time AI roles",
  pitch:
    "I design, build and ship AI agents, RAG systems and voice AI that run in production, with a focus on security, low latency and cost. I'm looking for a challenging role on an AI team where I can own systems from design to deployment.",
  now: "Building production AI at Swaran Soft · Founder of InfluPort",
  stack: ["Qwen", "OpenAI", "LangGraph", "MCP", "RAG", "FastAPI", "PyTorch"],
};

/** Home: why I self-host models, and what it buys a product. */
export const approach = {
  title: "Secure, fast and cost-efficient AI",
  intro:
    "Calling GPT or Grok for every request is fine for a prototype. At scale it gets expensive, sends your data to a third party, and adds a network round-trip to every answer. Where it pays off, I fine-tune open models such as Qwen and deploy them on our own servers.",
  pipeline: ["Open model, such as Qwen", "Fine-tuned on your data", "Deployed on your own servers", "Private, fast, lower cost"],
  pillars: [
    {
      id: "security",
      title: "Security",
      lead: "Your data stays on your servers.",
      body: "Self-hosted models keep prompts and documents inside your network. Agents ask before consequential actions, and business rules live in code, not in the prompt.",
    },
    {
      id: "latency",
      title: "Latency",
      lead: "Inference next to your app.",
      body: "Models served on our own GPUs, such as an NVIDIA GB10, with streamed responses. No third-party round-trip on every call.",
    },
    {
      id: "cost",
      title: "Cost",
      lead: "No per-token bill.",
      body: "Hosted APIs charge for every token, so the bill grows with every user. A fine-tuned open model runs on fixed infrastructure; hosted APIs stay for the jobs that need them.",
    },
  ],
} as const;

export const heroReadout = [
  { v: "96%", k: "retrieval relevance" },
  { v: "95%", k: "answers grounded" },
  { v: "~0.4s", k: "voice time-to-audio" },
];

export type Project = {
  id: "influport" | "voice" | "rag" | "fatmee" | "workbench" | "freelance";
  /** For the short cards on the home page. */
  label: string;
  short: string;
  depth: number;
  /** Which side of the screen the 3D window sits on. The text card takes the other side. */
  side: 1 | -1;
  accent: "signal" | "founder" | "freelance";
  badge: string;
  kind: string;
  title: string;
  summary: string;
  flow: string[];
  built: string[];
  metrics: { v: string; k: string }[];
  tagsLabel: string;
  tags: string[];
  /** Opened when the 3D window or the main button is clicked. */
  url: string;
  cta: string;
  links: { href: string; label: string }[];
  note?: string;
  shot: { src: string; alt: string; crop?: [number, number, number, number] };
};

/** Every project, in the order the camera flies through them on /projects. */
export const projects: Project[] = [
  {
    id: "voice",
    label: "Voice AI",
    short: "A phone agent that books appointments",
    depth: 1,
    side: 1,
    accent: "signal",
    badge: "Production · Live demo",
    kind: "Voice AI · client: Consiva AI",
    title: "A phone agent that books appointments on its own",
    summary:
      "A real-time voice agent on a live phone line. It works out what the caller wants and books the slot through backend tools, while Python enforces the business rules so a bad prompt can't break a booking.",
    flow: ["Exotel call", "Sarvam STT", "OpenAI + tools", "PostgreSQL", "Sarvam TTS"],
    built: [
      "A Pipecat pipeline that streams call audio over WebSockets from Exotel to Sarvam speech-to-text, an OpenAI model with tool calling, and Sarvam text-to-speech.",
      "Tools that validate dates, check availability and write bookings to PostgreSQL. The model handles language; code handles the rules.",
      "Call lifecycle handling: session identity through every stage, hang-up that waits for speech to finish, cleanup, and a 60-second limit with a goodbye queued at 50 seconds.",
    ],
    metrics: [
      { v: "~3 s", k: "speech → response" },
      { v: "~0.4 s", k: "TTS time-to-audio" },
      { v: "60 s", k: "hard call limit" },
    ],
    tagsLabel: "Stack",
    tags: ["Python", "Pipecat", "OpenAI", "Exotel", "Sarvam AI", "PostgreSQL", "WebSockets"],
    url: "https://consiva-voice.gignati.com",
    cta: "Open the live demo",
    links: [],
    note: "Code is client-owned.",
    shot: { src: "/shots/consiva-voice.png", alt: "Consiva AI voice agent demo sign-up screen" },
  },
  {
    id: "rag",
    label: "RAG",
    short: "A compliance assistant that cites its sources",
    depth: 2,
    side: -1,
    accent: "signal",
    badge: "Production · Live demo",
    kind: "RAG · client: Consiva.ai (DPDP compliance SaaS)",
    title: "A compliance assistant that cites its sources and re-indexes itself nightly",
    summary:
      "The assistant inside Consiva.ai answers questions about India's DPDP Act from 65 pages of product and legal content. Every answer carries numbered sources, and it says so when it can't find the answer.",
    flow: ["Firecrawl crawl", "Clean + diff", "bge-m3 embed", "Chroma", "FastAPI /ask", "Cited answer"],
    built: [
      "A nightly pipeline that re-crawls the site, diffs it against the last run and embeds only changed chunks (IDs are content hashes). The API hot-reloads the new index.",
      "Precision-tuned retrieval: top 8 chunks, at most 4 per page, and a relevance floor below which the assistant says it doesn't know.",
      "A FastAPI /ask endpoint with streaming, citations, history and rate limits; OpenAI with Gemini fallback; an embeddable React widget; Docker and nginx.",
      "A 42-question eval set, run before and after every change to cleaning, chunking, retrieval or prompts.",
    ],
    metrics: [
      { v: "96%", k: "retrieved chunks relevant" },
      { v: "95%", k: "answers fully grounded" },
      { v: "42", k: "eval questions per release" },
    ],
    tagsLabel: "Stack",
    tags: ["Python", "FastAPI", "LangChain", "ChromaDB", "bge-m3", "Firecrawl", "OpenAI / Gemini", "React", "Docker"],
    url: "https://consiva-ai-rag.gignati.com",
    cta: "Open the live demo",
    links: [{ href: "https://github.com/Shahnawazfatmi/enterprise_rag", label: "Source on GitHub" }],
    shot: {
      src: "/shots/consiva-rag.png",
      alt: "Consiva AI assistant answering a question with six numbered sources",
      crop: [1012, 196, 416, 624],
    },
  },
  {
    id: "fatmee",
    label: "Agentic AI",
    short: "FATMEE: an agent that plans, acts and asks first",
    depth: 3,
    side: 1,
    accent: "signal",
    badge: "R&D · Open source",
    kind: "Agentic AI · own project",
    title: "FATMEE: an AI coworker that plans, acts, and asks before it posts",
    summary:
      "Inspired by TARS from Interstellar. Give it a goal and it plans the steps, runs tools in parallel, checks its own results and replans. The planner runs on our own local model on an NVIDIA GB10, with Gemini as fallback.",
    flow: ["Goal", "Plan", "Parallel MCP tools", "Verify", "Replan", "You approve"],
    built: [
      "An agent loop: planner, parallel executor, verifier, replanner and a final goal check, with recovery when a step fails.",
      "Tools over MCP: web research with numbered sources, system diagnostics, Word reports, image generation, and a LinkedIn MCP server on the official API with OAuth 2.0.",
      "Human in the loop: outside actions pause for approval, checkpointed in SQLite so they survive restarts. LinkedIn runs in dry-run mode by default.",
      "A React mission-control screen that streams every step live, plus searchable task memory and 17 test modules.",
    ],
    metrics: [
      { v: "5–80 ms", k: "memory search, 50k entries" },
      { v: "17", k: "test modules" },
      { v: "dry run", k: "default for outside actions" },
    ],
    tagsLabel: "Stack",
    tags: ["Python", "FastAPI", "MCP", "LangGraph", "SQLite", "Local LLM on GB10", "Gemini", "React", "TypeScript"],
    url: "https://github.com/Shahnawazfatmi/TARS",
    cta: "View the source",
    links: [],
    shot: { src: "/shots/fatmee.png", alt: "FATMEE repository on GitHub" },
  },
  {
    id: "workbench",
    label: "Multi-agent \u00b7 contributor",
    short: "Gignaati Workbench",
    depth: 4,
    side: -1,
    accent: "signal",
    badge: "Contributor · Microsoft Store",
    kind: "Multi-agent desktop app · contributor, AI integration & agents",
    title: "Gignaati Workbench: a multi-agent AI coworker, live on the Microsoft Store",
    summary:
      "A local-first desktop AI coworker. You describe the outcome; its agents plan the steps, work across your files, terminal and 40+ connected apps, and check in before anything consequential. Bring your own model, or run offline with Ollama. It's a team product: I work on its AI integration and agent layer.",
    flow: ["Describe the outcome", "Agents plan", "Work across apps", "You approve", "Finished deliverable"],
    built: [
      "My scope is the AI integration and agent part of the product, not the whole app.",
      "AI integration: connecting the agents to whichever model the user brings, from cloud providers to local models through Ollama.",
      "Agent layer: the multi-agent flow that turns a described outcome into planned steps across files, terminal and connected apps.",
      "The product around it: local-first, 40+ app connectors, and approval before every consequential action.",
    ],
    metrics: [
      { v: "Live", k: "on the Microsoft Store" },
      { v: "40+", k: "connected apps" },
      { v: "BYO", k: "model, or offline via Ollama" },
    ],
    tagsLabel: "My area",
    tags: ["AI integration", "Multi-agent orchestration", "Bring your own model", "Ollama / local LLMs", "Tool calling"],
    url: "https://apps.microsoft.com/detail/xp8m0wnz5b095s?hl=en-GB&gl=IN",
    cta: "View on Microsoft Store",
    links: [],
    note: "Team product; I contribute the AI integration and agents.",
    shot: { src: "/shots/workbench.png", alt: "Gignaati Workbench listing on the Microsoft Store" },
  },
  {
    id: "influport",
    label: "Startup \u00b7 founder",
    short: "InfluPort",
    depth: 5,
    side: 1,
    accent: "founder",
    badge: "Founder · Live",
    kind: "My startup · founder & sole builder",
    title: "InfluPort: one link that wins creators brand deals",
    summary:
      "Indian creators get their portfolio, media kit and rupee rate card on one shareable link, plus an AI Creator Studio that plans their videos with them. I designed, built and run the whole product myself.",
    flow: ["Creator signs up", "Page live in ~10 min", "Shares one link", "Brand sends a brief", "Deal closes on WhatsApp"],
    built: [
      "Creator pages at influport.in/name with reach across 7 platforms, audience breakdown, brand case studies with results, and a rate card in rupees.",
      "AI Creator Studio: video ideas, hooks, scripts and captions in English, Hindi or Hinglish, with daily limits per plan.",
      "A brand inquiry inbox with budget and package fields and spam protection, plus a print-ready A4 media kit.",
      "Pro subscriptions through Razorpay (UPI, cards, net banking), a database hosted in India, and no ads or tracking cookies.",
    ],
    metrics: [
      { v: "~10 min", k: "to publish a page" },
      { v: "EN · HI", k: "+ Hinglish AI studio" },
      { v: "₹0 / ₹399", k: "free and Pro plans" },
    ],
    tagsLabel: "What I own",
    tags: ["Product", "Design", "Full-stack", "LLM features", "Payments", "Deployment"],
    url: "https://influport.in",
    cta: "Open influport.in",
    links: [],
    shot: { src: "/shots/influport.png", alt: "InfluPort home page: One link that wins you brand deals" },
  },
  {
    id: "freelance",
    label: "Freelance",
    short: "A B2B lead-generation website",
    depth: 6,
    side: -1,
    accent: "freelance",
    badge: "Freelance · Live",
    kind: "Freelance · client: Innovations Demandify & Supply, New Delhi",
    title: "A lead-generation website for a B2B bulk-supply business",
    summary:
      "A New Delhi supplier of corporate gifts, office furniture, housekeeping supplies and dustbins needed one site that turns bulk buyers into quote requests. I designed, built and shipped it end to end.",
    flow: ["Buyer finds a category", "Downloads a catalogue", "Asks on WhatsApp", "Sends the quote form", "Owner follows up"],
    built: [
      "Seven product category pages and four downloadable PDF catalogues, each with an \"Ask for prices\" WhatsApp link.",
      "A quote form that captures category, quantity and delivery city, plus prefilled WhatsApp click-to-chat on every page.",
      "Search-friendly structure: a descriptive title for every page, and an FAQ that answers minimum orders, GST invoices and delivery times.",
      "Built with Next.js and optimised product imagery, deployed on the client's own domain.",
    ],
    metrics: [
      { v: "7", k: "product categories" },
      { v: "4", k: "PDF catalogues" },
      { v: "2", k: "ways to enquire" },
    ],
    tagsLabel: "Scope",
    tags: ["Next.js", "Responsive design", "SEO", "Lead capture", "WhatsApp", "Deployment"],
    url: "https://www.innovationdemandifysupply.com",
    cta: "Open the live site",
    links: [],
    shot: { src: "/shots/ids.png", alt: "Innovations Demandify & Supply home page: One partner for everything your organisation buys in bulk" },
  },
];

export const lab = [
  {
    id: "gb10",
    tag: "Edge inference",
    title: "Self-hosted voice stack on an NVIDIA GB10",
    body: "Running the voice agent's LLM and speech models on local hardware instead of cloud APIs, for lower latency and lower cost per call.",
    stat: { v: "local", k: "LLM + STT + TTS" },
    tags: ["NVIDIA GB10", "Local LLM", "Voice AI"],
  },
  {
    id: "bert",
    tag: "Published research",
    title: "Text emotion classification with BERT",
    body: "Fine-tuned bert-base-uncased in PyTorch for 7 emotions, checked with a confusion matrix and macro F1, and published as a research paper.",
    stat: { v: "94%", k: "precision & recall" },
    tags: ["PyTorch", "Transformers", "NLP"],
    link: { href: "https://huggingface.co/fatmee", label: "Hugging Face" },
  },
  {
    id: "ckd",
    tag: "Healthcare ML",
    title: "Early chronic kidney disease detection",
    body: "A Random Forest and Logistic Regression ensemble trained on ~400 clinical records, served as a Flask web app for real-time prediction.",
    stat: { v: "100%", k: "recall · 96.25% accuracy" },
    tags: ["scikit-learn", "Flask", "pandas"],
    link: { href: "https://github.com/Shahnawazfatmi/ECKD-detection-ml-app", label: "GitHub" },
  },
  {
    id: "movies",
    tag: "Recommender system",
    title: "Content-based movie recommender",
    body: "Represents every movie by its genres, cast and plot, then recommends the closest titles by cosine similarity.",
    stat: { v: "top-k", k: "similar titles per movie" },
    tags: ["Content-based filtering", "Vectorisation", "Cosine similarity"],
  },
];

/** The three things I want to be hired for. Each points at the work that proves it. */
export const competencies = [
  {
    no: "01",
    title: "AI agents & agentic systems",
    body: "Agents that plan, call tools and finish real tasks, single or multi-agent, with business rules enforced in code and a person approving anything consequential.",
    proof: [
      { label: "FATMEE", href: "/projects/#fatmee" },
      { label: "Gignaati Workbench", href: "/projects/#workbench" },
      { label: "Voice agent", href: "/projects/#voice" },
    ],
  },
  {
    no: "02",
    title: "AI system design",
    body: "Architecture for real-time and retrieval systems: latency and cost budgets, streaming, self-hosted vs. API inference, evaluation sets before launch, and monitoring after it.",
    proof: [
      { label: "Voice on NVIDIA GB10", href: "/projects/#lab" },
      { label: "RAG with evals", href: "/projects/#rag" },
    ],
  },
  {
    no: "03",
    title: "Full-stack AI development",
    body: "From the model to the product people pay for: Python and FastAPI back ends, React and Next.js front ends, databases, payments and deployment.",
    proof: [
      { label: "InfluPort", href: "/projects/#influport" },
      { label: "RAG API + widget", href: "/projects/#rag" },
    ],
  },
];

export const skills = [
  {
    group: "Agents & orchestration",
    items: ["LangGraph", "LangChain", "Multi-agent workflows", "Tool / function calling", "MCP", "Human-in-the-loop", "Guardrails & validation"],
  },
  {
    group: "LLMs & retrieval",
    items: ["Qwen (open-weight)", "Fine-tuning", "OpenAI", "Gemini", "Local LLMs on NVIDIA GB10", "Structured outputs", "RAG pipelines", "bge-m3 / MiniLM", "ChromaDB", "FAISS", "Pinecone", "Grounding checks"],
  },
  {
    group: "System design & MLOps",
    items: ["Self-hosted inference", "Streaming (WebSocket, SSE)", "Latency & cost budgets", "Data privacy", "Evaluation sets", "Docker", "nginx", "Monitoring & rate limits"],
  },
  {
    group: "Voice AI",
    items: ["Pipecat", "Sarvam STT / TTS", "Exotel telephony", "Real-time audio", "Latency measurement"],
  },
  {
    group: "Full-stack",
    items: ["Python", "FastAPI", "Flask", "PostgreSQL", "SQLite", "React", "Next.js", "TypeScript", "Tailwind CSS", "Three.js", "Razorpay"],
  },
  {
    group: "ML & NLP",
    items: ["PyTorch", "Hugging Face Transformers", "BERT fine-tuning", "scikit-learn", "XGBoost", "Recommender systems"],
  },
];

export const experience = [
  {
    when: "Present",
    title: "Founder & sole builder",
    org: "InfluPort",
    body: "Built and run a live creator-business platform: portfolios, media kits, brand inquiries, an AI Creator Studio and paid plans.",
    href: "/projects/#influport",
  },
  {
    when: "Jul 2026 – present",
    title: "AI/ML Engineer Intern",
    org: "Swaran Soft Support Solutions",
    body: "Shipped a real-time voice agent and a production RAG assistant for Consiva, each with evaluation before release.",
    href: "/projects/#voice",
  },
  {
    when: "2026",
    title: "Contributor, AI integration & agents",
    org: "Gignaati Workbench",
    body: "Working on the AI integration and multi-agent layer of a desktop AI coworker that's live on the Microsoft Store.",
    href: "/projects/#workbench",
  },
  {
    when: "2022 – 2026",
    title: "B.Tech, Computer Science & Engineering",
    org: "Integral University, Lucknow",
    body: "Graduated in First Division. Published research on BERT emotion classification. Event coordinator for a 10+ member team, inter-college debate winner, Internshala Campus Ambassador.",
    credential: {
      full: "/me/btech-degree.jpg",
      thumb: "/me/btech-degree-thumb.jpg",
      alt: "B.Tech degree certificate in Computer Science and Engineering from Integral University, First Division, issued 3 November 2026",
      caption: "Degree certificate · issued 3 Nov 2026",
    },
  },
];

export const quickFacts = [
  { k: "Role", v: "AI Engineer: agents, AI system design, full-stack AI" },
  { k: "Open to", v: "AI Engineer · Agentic AI · AI Automation · Full-stack AI roles" },
  { k: "Building", v: "InfluPort (founder) · Swaran Soft (AI/ML)" },
  { k: "Strongest proof", v: "96% relevant retrieval, 95% grounded answers" },
  { k: "Education", v: "B.Tech CSE, Integral University · First Division, 2026" },
  { k: "Based in", v: "Lucknow, India · IST" },
  { k: "Focus", v: "Security, latency and cost-efficient AI" },
];
