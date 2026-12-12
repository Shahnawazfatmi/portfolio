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
  portrait: "/me/portrait.jpg",
  avatar: "/me/avatar.webp",
  location: "Lucknow, India",
  timezone: "IST (UTC+5:30)",
};

/**
 * The page is one forward pass through a neural network. Each section is a layer,
 * and `depth` is how far the 3D camera has flown when that section is centred.
 */
export const layers = [
  { id: "top", depth: 0, name: "input" },
  { id: "influport", depth: 1, name: "founder" },
  { id: "voice", depth: 2, name: "voice" },
  { id: "rag", depth: 3, name: "retrieval" },
  { id: "fatmee", depth: 4, name: "agents" },
  { id: "workbench", depth: 5, name: "multi-agent" },
  { id: "freelance", depth: 6, name: "freelance" },
  { id: "lab", depth: 7, name: "lab" },
  { id: "method", depth: 8, name: "method" },
  { id: "stack", depth: 9, name: "skills" },
  { id: "about", depth: 10, name: "about" },
  { id: "contact", depth: 11, name: "output" },
] as const;

export const LAST_DEPTH = layers[layers.length - 1].depth;

export type LayerId = (typeof layers)[number]["id"];
export const depthOf = (id: LayerId) => layers.find((l) => l.id === id)!.depth;

export const nav = [
  { href: "#work", label: "Work" },
  { href: "#influport", label: "InfluPort" },
  { href: "#freelance", label: "Freelance" },
  { href: "#stack", label: "Skills" },
  { href: "#about", label: "About" },
];

/** What I'm open to. Shown in the hero, About and Contact. */
export const availability = {
  status: "Available now",
  pitch:
    "I'm looking for a challenging AI engineering role where I can own systems end to end, and I take on a few freelance builds at a time.",
  roles: ["AI Engineer", "Agentic AI / LLM Engineer", "Full-stack AI Developer"],
  freelance: ["AI agents", "RAG assistants", "Voice AI", "AI MVPs"],
  where: "Remote-ready · based in Lucknow, India (IST)",
};

export const heroReadout = [
  { v: "96%", k: "retrieval relevance" },
  { v: "95%", k: "answers grounded" },
  { v: "~0.4s", k: "TTS time-to-audio" },
  { v: "3", k: "systems live" },
];

export type Project = {
  id: "influport" | "voice" | "rag" | "fatmee" | "workbench" | "freelance";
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

export const projects: Project[] = [
  {
    id: "influport",
    depth: 1,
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
    id: "voice",
    depth: 2,
    side: -1,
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
    depth: 3,
    side: 1,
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
    depth: 4,
    side: -1,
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
    depth: 5,
    side: 1,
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
    id: "freelance",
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

export const principles = [
  { title: "Numbers before claims", body: "Every system ships with a test set and measured results." },
  { title: "Rules live in code", body: "The model handles language. Code enforces your business rules." },
  { title: "People approve what goes out", body: "Anything that acts on the outside world can wait for a person's OK." },
];

export const process = [
  { title: "Scope", body: "A free 30-minute call, then fixed deliverables, timeline and price in writing." },
  { title: "Build", body: "Working software every week, not slides." },
  { title: "Evaluate", body: "A test set from your real questions or calls, scored before launch." },
  { title: "Deploy", body: "Docker, monitoring, alerts and rate limits. Production, not a notebook." },
  { title: "Hand over", body: "Docs, a walkthrough for your team, and support if you want it." },
];

/** The three things I want to be hired for. Each points at the work that proves it. */
export const competencies = [
  {
    no: "01",
    title: "AI agents & agentic systems",
    body: "Agents that plan, call tools and finish real tasks, single or multi-agent, with business rules enforced in code and a person approving anything consequential.",
    proof: [
      { label: "FATMEE", href: "#fatmee" },
      { label: "Gignaati Workbench", href: "#workbench" },
      { label: "Voice agent", href: "#voice" },
    ],
  },
  {
    no: "02",
    title: "AI system design",
    body: "Architecture for real-time and retrieval systems: latency budgets, streaming, cloud vs. self-hosted inference, evaluation sets before launch, and monitoring after it.",
    proof: [
      { label: "Voice on NVIDIA GB10", href: "#lab" },
      { label: "RAG with evals", href: "#rag" },
    ],
  },
  {
    no: "03",
    title: "Full-stack AI development",
    body: "From the model to the product people pay for: Python and FastAPI back ends, React and Next.js front ends, databases, payments and deployment.",
    proof: [
      { label: "InfluPort", href: "#influport" },
      { label: "Freelance build", href: "#freelance" },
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
    items: ["OpenAI", "Gemini", "Local LLMs on NVIDIA GB10", "Structured outputs", "RAG pipelines", "bge-m3 / MiniLM", "ChromaDB", "FAISS", "Pinecone", "Grounding checks"],
  },
  {
    group: "System design & MLOps",
    items: ["Streaming (WebSocket, SSE)", "Latency & cost budgets", "Self-hosted inference", "Evaluation sets", "Docker", "nginx", "Monitoring & rate limits"],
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
    href: "#influport",
  },
  {
    when: "Jul 2026 – present",
    title: "AI/ML Engineer Intern",
    org: "Swaran Soft Support Solutions",
    body: "Shipped a real-time voice agent and a production RAG assistant for Consiva, each with evaluation before release.",
    href: "#voice",
  },
  {
    when: "2026",
    title: "Contributor, AI integration & agents",
    org: "Gignaati Workbench",
    body: "Working on the AI integration and multi-agent layer of a desktop AI coworker that's live on the Microsoft Store.",
    href: "#workbench",
  },
  {
    when: "2026",
    title: "Freelance web build",
    org: "Innovations Demandify & Supply",
    body: "Designed and shipped a lead-generation website for a New Delhi B2B supplier: category pages, catalogues, quote form and WhatsApp funnel.",
    href: "#freelance",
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
  { k: "Open to", v: "Full-time AI engineering roles · freelance & contract" },
  { k: "Building", v: "InfluPort (founder) · Swaran Soft (AI/ML)" },
  { k: "Strongest proof", v: "96% relevant retrieval, 95% grounded answers" },
  { k: "Education", v: "B.Tech CSE, Integral University · First Division, 2026" },
  { k: "Based in", v: "Lucknow, India · IST" },
  { k: "Works with", v: "Teams in the US, UK and India" },
];
