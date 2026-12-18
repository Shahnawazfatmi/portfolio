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
  location: "Gurugram, India",
  timezone: "IST (UTC+5:30)",
};

/** The newspaper the site is set as. */
export const paper = {
  name: "The Daily Inference",
  motto: "Production AI, built and shipped",
  /** Headlines that run along the ticker under the masthead. */
  ticker: [
    "Open to full-time AI engineering roles",
    "Consiva voice agent answers a live phone line",
    "RAG assistant reaches 96% retrieval relevance",
    "Gignaati Workbench live on the Microsoft Store",
    "InfluPort, founded and built end to end",
    "Fine-tuned Qwen models served on our own GPUs",
    "Self-hosted voice stack running on an NVIDIA GB10",
  ],
};

export const nav = [
  { href: "/#top", label: "Front page" },
  { href: "/projects/", label: "Projects" },
  { href: "/#approach", label: "Approach" },
  { href: "/#stack", label: "Skills" },
  { href: "/#about", label: "Profile" },
  { href: "/#contact", label: "Contact" },
];

/** What I'm open to. Shown in the hero, About and Contact. */
export const availability = {
  /** The hero heading types through these. */
  roles: ["AI Engineer", "Agentic AI Developer", "AI Automation Engineer", "Full-stack AI Engineer"],
  status: "Available for full-time AI roles",
  pitch: "I build and ship AI agents, RAG systems and voice AI for production, with a focus on security, latency and cost.",
  now: "Building production AI at Swaran Soft · Founder of InfluPort",
  stack: ["Qwen", "OpenAI", "LangGraph", "MCP", "RAG", "FastAPI", "PyTorch"],
};

/** Home: why I self-host models, and what it buys a product. */
export const approach = {
  title: "Secure, fast and cost-efficient AI",
  intro: "Per-token APIs like GPT and Grok get expensive at scale and send your data elsewhere. Where it pays off, I fine-tune open models such as Qwen and run them on our own servers.",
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
  /** Opened when the screenshot or the main button is clicked. */
  url: string;
  cta: string;
  links: { href: string; label: string }[];
  note?: string;
  shot: { src: string; alt: string; crop?: [number, number, number, number] };
};

/** Every project, in the order they run on /projects. */
export const projects: Project[] = [
  {
    id: "voice",
    label: "Voice AI",
    short: "A phone agent that books appointments",
    accent: "signal",
    badge: "Production · Live demo",
    kind: "Voice AI · client: Consiva AI",
    title: "A phone agent that books appointments on its own",
    summary:
      "A real-time phone agent that books appointments through backend tools, with the business rules enforced in Python.",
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
    accent: "signal",
    badge: "Production · Live demo",
    kind: "RAG · client: Consiva.ai (DPDP compliance SaaS)",
    title: "A compliance assistant that cites its sources and re-indexes itself nightly",
    summary:
      "Answers questions about India's DPDP Act with numbered sources, and says so when it can't find the answer.",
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
    accent: "signal",
    badge: "R&D · Open source",
    kind: "Agentic AI · own project",
    title: "FATMEE: an AI coworker that plans, acts, and asks before it posts",
    summary:
      "Give it a goal and it plans, runs tools in parallel, checks its results and replans, on our own local model on an NVIDIA GB10.",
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
    accent: "signal",
    badge: "Contributor · Microsoft Store",
    kind: "Multi-agent desktop app · contributor, AI integration & agents",
    title: "Gignaati Workbench: a multi-agent AI coworker, live on the Microsoft Store",
    summary:
      "A local-first desktop AI coworker on the Microsoft Store. It's a team product; I work on its AI integration and agent layer.",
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
    shot: { src: "/shots/workbench.png", alt: "Gignaati Workbench listing on the Microsoft Store" },
  },
  {
    id: "influport",
    label: "Startup \u00b7 founder",
    short: "InfluPort",
    accent: "founder",
    badge: "Founder · Live",
    kind: "My startup · founder & sole builder",
    title: "InfluPort: one link that wins creators brand deals",
    summary:
      "Portfolio, media kit and rate card on one link for Indian creators, plus an AI Creator Studio. I built and run it end to end.",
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
    accent: "freelance",
    badge: "Freelance · Live",
    kind: "Freelance · client: Innovations Demandify & Supply, New Delhi",
    title: "A lead-generation website for a B2B bulk-supply business",
    summary:
      "A B2B site that turns bulk buyers into quote requests for a New Delhi supplier, built end to end.",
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
    body: "The voice agent's LLM and speech models on local hardware, for lower latency and cost.",
    stat: { v: "local", k: "LLM + STT + TTS" },
    tags: ["NVIDIA GB10", "Local LLM", "Voice AI"],
  },
  {
    id: "bert",
    tag: "Published research",
    title: "Text emotion classification with BERT",
    body: "BERT fine-tuned for 7 emotions, published as a research paper.",
    stat: { v: "94%", k: "precision & recall" },
    tags: ["PyTorch", "Transformers", "NLP"],
    link: { href: "https://huggingface.co/fatmee", label: "Hugging Face" },
  },
  {
    id: "ckd",
    tag: "Healthcare ML",
    title: "Early chronic kidney disease detection",
    body: "An ensemble model on clinical records, served as a Flask app.",
    stat: { v: "100%", k: "recall · 96.25% accuracy" },
    tags: ["scikit-learn", "Flask", "pandas"],
    link: { href: "https://github.com/Shahnawazfatmi/ECKD-detection-ml-app", label: "GitHub" },
  },
  {
    id: "movies",
    tag: "Recommender system",
    title: "Content-based movie recommender",
    body: "Recommends the closest titles by genre, cast and plot.",
    stat: { v: "top-k", k: "similar titles per movie" },
    tags: ["Content-based filtering", "Vectorisation", "Cosine similarity"],
  },
];

/** The three things I want to be hired for. Each points at the work that proves it. */
export const competencies = [
  {
    no: "01",
    title: "AI agents & agentic systems",
    body: "Agents that plan, call tools and finish real tasks, with a person approving what matters.",
    proof: [
      { label: "FATMEE", href: "/projects/#fatmee" },
      { label: "Gignaati Workbench", href: "/projects/#workbench" },
      { label: "Voice agent", href: "/projects/#voice" },
    ],
  },
  {
    no: "02",
    title: "AI system design",
    body: "Real-time and retrieval systems built to latency, cost and evaluation budgets.",
    proof: [
      { label: "Voice on NVIDIA GB10", href: "/projects/#lab" },
      { label: "RAG with evals", href: "/projects/#rag" },
    ],
  },
  {
    no: "03",
    title: "Full-stack AI development",
    body: "From the model to the product: FastAPI back ends, React and Next.js front ends.",
    proof: [
      { label: "InfluPort", href: "/projects/#influport" },
      { label: "RAG API + widget", href: "/projects/#rag" },
    ],
  },
];

export const skills = [
  { group: "Agents & orchestration", items: ["LangGraph", "LangChain", "MCP", "Tool calling", "Multi-agent workflows"] },
  { group: "LLMs & retrieval", items: ["Qwen fine-tuning", "OpenAI", "RAG pipelines", "ChromaDB", "FAISS"] },
  { group: "System design & MLOps", items: ["Self-hosted inference", "Streaming", "Evaluation sets", "Docker", "nginx"] },
  { group: "Voice AI", items: ["Pipecat", "Sarvam STT / TTS", "Exotel", "Real-time audio"] },
  { group: "Full-stack", items: ["Python", "FastAPI", "PostgreSQL", "React", "Next.js", "TypeScript"] },
  { group: "ML & NLP", items: ["PyTorch", "Transformers", "BERT", "scikit-learn", "XGBoost"] },
];

export const experience = [
  {
    when: "Present",
    title: "Founder & sole builder",
    org: "InfluPort",
    body: "A live creator-business platform with an AI Creator Studio.",
    href: "/projects/#influport",
  },
  {
    when: "Jul 2026 – present",
    title: "AI/ML Engineer Intern",
    org: "Swaran Soft Support Solutions",
    body: "Shipped a real-time voice agent and a production RAG assistant.",
    href: "/projects/#voice",
  },
  {
    when: "2026",
    title: "Contributor, AI integration & agents",
    org: "Gignaati Workbench",
    body: "The AI integration and agent layer of a desktop AI coworker.",
    href: "/projects/#workbench",
  },
  {
    when: "2022 – 2026",
    title: "B.Tech, Computer Science & Engineering",
    org: "Integral University, Lucknow",
    body: "First Division. Published research on BERT emotion classification.",
    credential: {
      full: "/me/btech-degree.jpg",
      thumb: "/me/btech-degree-thumb.jpg",
      alt: "B.Tech degree certificate in Computer Science and Engineering from Integral University, First Division, issued 3 November 2026",
      caption: "Degree certificate · issued 3 Nov 2026",
    },
  },
];

export const quickFacts = [
  { k: "Role", v: "AI Engineer" },
  { k: "Open to", v: "Full-time AI roles · remote-ready" },
  { k: "Education", v: "B.Tech CSE · First Division, 2026" },
  { k: "Based in", v: "Gurugram · from Patna, Bihar" },
];
