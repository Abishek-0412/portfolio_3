export const profile = {
  firstName: "ABISHEK",
  lastName: "N",
  role: "Full Stack Developer",
  title: "Developer Lead",
  location: "Coimbatore, India",
  email: "abishekn0412@gmail.com",
  resume: "/Abishek-N-Resume.pdf",
  socials: [
    { label: "GitHub", href: "https://github.com/Abishek-0412" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/abishek-n-487a54218" },
    { label: "X / Twitter", href: "https://x.com/AbishekN0412" },
  ],
  summary:
    "Full Stack Developer with 4+ years designing, developing, and deploying scalable, high-performance web applications across e-commerce, SaaS, and AI-driven platforms — from distributed system design and real-time communication to database optimization, observability, and LLM-powered automation.",
  /** Rotating phrases in the hero: "I build …" */
  builds: [
    "real-time commerce platforms",
    "LLM agent workflows",
    "observable cloud systems",
    "cross-platform apps",
  ],
};

export const stats = [
  { value: 4, suffix: "+", label: "Years building production software" },
  { value: 40, suffix: "%", label: "Faster data retrieval via query tuning" },
  { value: 5, suffix: "", label: "Major platforms shipped" },
  { value: 1, suffix: " mo", label: "Full-stack matrimony MVP, end to end" },
];

export const projects = [
  {
    name: "Corksy",
    tagline: "Multi-Site Wine E-commerce & POS",
    kind: "E-commerce · Real-time",
    accent: "#f0640d",
    tags: ["React", "Node.js", "PostgreSQL", "WebSockets"],
    points: [
      "Online storefront + offline POS with real-time inventory sync across channels",
      "End-to-end booking module — experience creation, time-slot management and ticket lifecycle",
      "Cart-hold reservations, multiple payment providers & wallets, RBAC and event-driven order updates",
    ],
  },
  {
    name: "Incentive Fox",
    tagline: "Referral, Rewards & B2B Platform",
    kind: "B2B · Integrations",
    accent: "#e8a33d",
    tags: ["AngularJS", "MSSQL", "REST APIs"],
    points: [
      "QR-based referrals and loyalty campaigns with automated gift-card fulfillment (SVS, Tango)",
      "FTP batch pipelines with validation and reconciliation of failed transactions",
      "B2B partner onboarding, Wufoo + Zapier integrations and a customer rewards dashboard",
    ],
  },
  {
    name: "SpotMI",
    tagline: "Matrimony Platform — Web & Mobile",
    kind: "Cross-platform · GraphQL",
    accent: "#e2557a",
    tags: ["React", "Node.js", "GraphQL", "PostgreSQL", "Flutter"],
    points: [
      "Led delivery of the full platform in 1 month with a small team",
      "Scalable GraphQL APIs plus Android & iOS apps in Flutter",
      "Secure authentication, encrypted chat, privacy controls and intelligent image validation",
    ],
  },
  {
    name: "aRa",
    tagline: "AI Agent Platform",
    kind: "AI · LLM Agents",
    accent: "#9b7bff",
    tags: ["Python", "LLMs", "LangChain", "LangGraph"],
    points: [
      "Agent system that automates product content and development workflows",
      "Generates SRDs, test cases and structured product descriptions via LLM pipelines",
      "Reusable prompt frameworks for consistent, reliable outputs",
    ],
  },
  {
    name: "Retina Watch",
    tagline: "AI Medical Imaging System",
    kind: "ML · Computer Vision",
    accent: "#3fb8a8",
    tags: ["Python", "PyTorch", "Computer Vision"],
    points: [
      "Models that detect retina-related conditions from medical imaging",
      "Preprocessing and training pipelines with classification & anomaly detection",
      "Predictive models integrated into workflows for real-time analysis",
    ],
  },
];

export type TerminalLine = { t: "cmd" | "err" | "note" | "sum"; text: string };

/** What a project card shows on its left: a screenshot, a phone or device render, or real terminal output. */
export type ProjectVisual =
  | { kind: "image"; src: string; frame: "phone" | "device" | "screen"; alt: string }
  | { kind: "terminal"; title: string; lines: TerminalLine[] };

export type OwnProject = {
  name: string;
  tagline: string;
  status: string;
  platform: string;
  accent: string;
  description: string;
  highlights: string[];
  tags: string[];
  visual: ProjectVisual;
  links: { label: string; href: string }[];
};

/** Independent projects, separate from company delivery. */
export const ownProjects: OwnProject[] = [
  {
    name: "VayalMate",
    tagline: "A farm guide and shop for South India, in 3D",
    status: "Live · demo",
    platform: "Web · responsive",
    accent: "#9ccc3c",
    description:
      "An animated site for farmers in South India. On the home page, 3D crops come apart as you scroll to show what is inside. Behind it is a working guide: which crops to grow together, what each state is known for, how to read a soil report and what to sow this month. The shop runs on sample products and prices.",
    highlights: [
      "3D maize, coconut, sunflower and tomato that open layer by layer on scroll",
      "Library of 34 crops with Tamil names, planting months and spacing",
      "Companion planting drawn as field rows, based on TNAU guides",
      "Clickable India map: pick a state for its crops, or a crop for its top states",
      "Soil lab with a jar test and a soil report reader",
    ],
    tags: ["React", "TypeScript", "Three.js", "Tailwind CSS", "Motion", "Vite"],
    visual: { kind: "image", src: "/image/vayalmate-farm.webp", frame: "screen", alt: "VayalMate home page with panels for crops, soil layers, companion planting and a map of India" },
    links: [
      { label: "Visit website", href: "https://vayalmate.netlify.app/" },
      { label: "View on GitHub", href: "https://github.com/Abishek-0412/vayalmate" },
    ],
  },
  {
    name: "Issuefold",
    tagline: "A fast issue tracker teams run on their own server",
    status: "Live · self-hosted",
    platform: "Web · self-hosted",
    accent: "#3b82f6",
    description:
      "An issue tracker built for speed and for keeping a team's data its own. People sign in with an email link instead of a password, track work in a keyboard-driven list or a drag-and-drop board, and shape their own statuses and labels. It runs as a single container next to the team's own PostgreSQL, and every release backs up the database before it changes anything.",
    highlights: [
      "Keyboard-first: create with C, switch views with B and L, step with J and K",
      "Board and list views; every active status is a column you can drag onto",
      "Passwordless email sign-in; invites bound to a single address",
      "Each workspace sealed off by PostgreSQL row-level security",
      "One Docker image beside your own Postgres; releases back up first and never drop data",
    ],
    tags: ["React", "TypeScript", "Fastify", "PostgreSQL", "Drizzle", "Docker"],
    visual: { kind: "image", src: "/image/issuefold-board.webp", frame: "screen", alt: "The Issuefold board with issues across Backlog, Todo, In Progress and In Review columns" },
    links: [
      { label: "Visit website", href: "https://3000-agrirgyuzstm54evqopbjvphzu.instabox.tech" },
    ],
  },
  {
    name: "Keelson",
    tagline: "One memory and one toolset for every coding agent",
    status: "Released · v0.1.2",
    platform: "Desktop · Linux and Windows",
    accent: "#4fb6c2",
    description:
      "A desktop app that gives Claude Code, Codex and Cursor the same project memory. Agents propose decisions, a person accepts or rejects them, and every agent recalls the accepted ones over MCP. It also keeps one list of MCP servers and skills and syncs it into each agent.",
    highlights: [
      "Decision board: agents propose, a person accepts or rejects",
      "Agents recall decisions and architecture notes over MCP",
      "One MCP server list synced to Claude Code, Codex and Cursor",
      "Skills shared to every agent from one folder",
      "Rulewarden page to manage each repo's rules",
    ],
    tags: ["Electron", "React", "TypeScript", "Node.js", "MCP", "Tailwind CSS"],
    visual: { kind: "image", src: "/image/keelson-board.webp", frame: "screen", alt: "The Keelson decision board with proposed, accepted and superseded decisions" },
    links: [
      { label: "Visit website", href: "https://abishek-0412.github.io/Keelson/" },
    ],
  },
  {
    name: "Rulewarden",
    tagline: "Rules for AI agents, checked on every commit",
    status: "Published on npm · v0.1.0",
    platform: "CLI · Git hook · MCP server",
    accent: "#e0a43a",
    description:
      "A rule in AGENTS.md is a request that agents sometimes break. Rulewarden writes the important rules into rulewarden.yaml and checks them in a git hook, in CI and inside the agent's own loop, so a broken rule stops the commit with a message the agent can act on.",
    highlights: [
      "Nine rule types: files, text, imports, calls, names, pairs, size, dependencies, commits",
      "Built-in rules for secrets, .env files and merge markers",
      "Agent-only rules: agents cannot edit CI or the rule files",
      "Read-only MCP server so agents check their own changes",
      "Published with npm provenance",
    ],
    tags: ["TypeScript", "Node.js", "MCP", "Babel parser", "Zod", "YAML"],
    visual: {
      kind: "terminal",
      title: "git commit",
      lines: [
        { t: "cmd", text: 'git commit -m "Add checkout flow"' },
        { t: "err", text: "✖ .env  no-env-files" },
        { t: "note", text: "Do not commit .env files." },
        { t: "err", text: "✖ src/app.ts:2  no-debugger" },
        { t: "note", text: "Remove the debugger statement." },
        { t: "sum", text: "2 errors · 6 rules checked · changes by claude" },
        { t: "note", text: "Fix the errors above, then commit again." },
      ],
    },
    links: [
      { label: "View on GitHub", href: "https://github.com/Abishek-0412/Rulewarden" },
      { label: "npm", href: "https://www.npmjs.com/package/rulewarden" },
    ],
  },
  {
    name: "AV Chat",
    tagline: "Private chat that keeps nothing on disk",
    status: "In development",
    platform: "Android",
    accent: "#1aa37a",
    description:
      "An Android messenger with end-to-end encryption. Messages stay in memory and clear when the app closes. No database and no cloud copy. One-to-one and group calls run over WebRTC through a Dart relay that stores nothing.",
    highlights: [
      "Messages live in RAM and clear when the app closes",
      "Encryption keys stay on the device",
      "AV-ID identity, with no phone number required",
      "Screenshots blocked with FLAG_SECURE",
      "Stateless relay: memory only, nothing written to disk",
    ],
    tags: ["Flutter", "Dart", "WebRTC", "E2E encryption", "MVVM"],
    visual: { kind: "image", src: "/image/av-chat.png", frame: "phone", alt: "" },
    links: [{ label: "View on GitHub", href: "https://github.com/Abishek-0412/AV_chat" }],
  },
  {
    name: "VockyCall",
    tagline: "Voice calls over WiFi and Bluetooth, offline",
    status: "Unreleased",
    platform: "Android",
    accent: "#4aa3e8",
    description:
      "Local voice calls between Android phones over WiFi or Bluetooth. No internet, SIM, or server. WiFi calls use WebRTC. Bluetooth calls use a native Kotlin RFCOMM service, with group calls and push-to-talk included.",
    highlights: [
      "WiFi and Bluetooth at the same time, with no internet",
      "Group calls over WiFi with WebRTC",
      "Bluetooth calls without pairing, via RFCOMM",
      "Device discovery with UDP multicast and subnet broadcast",
      "Push-to-talk, mute, and speaker or earpiece",
    ],
    tags: ["Flutter", "Dart", "WebRTC", "Kotlin", "Riverpod", "Bluetooth"],
    visual: { kind: "image", src: "/image/vocky.png", frame: "device", alt: "" },
    links: [{ label: "View on GitHub", href: "https://github.com/Abishek-0412/vocky_call" }],
  },
];

export const experience = {
  role: "Full Stack Developer / Developer Lead",
  company: "Brightspot Technology Solutions",
  location: "Coimbatore",
  period: "Mar 2022 — Present",
  tabs: [
    {
      label: "Achievements",
      items: [
        "Built scalable full-stack applications for e-commerce and service platforms with React.js and Node.js",
        "Implemented WebSocket-based real-time sync of payment and transaction statuses",
        "Engineered concurrency control to prevent duplicate transactions in high-traffic flows",
        "Optimized queries and indexing, improving data retrieval efficiency by up to 40%",
        "Hardened Node.js + PostgreSQL services against SQL injection and bot attacks",
        "Integrated Google Analytics (gtag.js) to track user behavior and drive product decisions",
      ],
    },
    {
      label: "Engineering",
      items: [
        "Distributed tracing across microservices with OpenTelemetry",
        "Centralized logging, monitoring and alerting with Datadog",
        "Controlled rollouts using Flipt feature flags",
        "Caching, API optimization and efficient data-access patterns to cut latency",
        "Real-time dashboards for application performance, errors and system health",
        "Resilient systems with retries, error handling and fault tolerance",
        "Edge protection with WAF, rate limiting and load balancing",
      ],
    },
    {
      label: "Leadership",
      items: [
        "Led development across multiple projects through the full SDLC",
        "Coordinated product, QA and design to deliver on schedule",
        "Ran sprints and workflows in Linear; active in all Agile ceremonies",
        "Conducted code reviews and mentored junior developers",
        "Resolved critical production issues fast to minimize downtime",
      ],
    },
  ],
};

export const milestones = [
  { title: "M.Sc B.Ed in Computer Science", meta: "Government College of Arts and Science, Coimbatore", period: "2022" },
];

export const ai = {
  points: [
    { title: "Agentic workflows", body: "LangGraph agents that turn input parameters into SRDs, test cases and structured product descriptions." },
    { title: "Prompt frameworks", body: "Reusable, versioned prompt templates that keep LLM output consistent and reliable." },
    { title: "AI-assisted delivery", body: "Cursor, Claude CLI, Codex CLI and Antigravity in the daily loop — SpotMI shipped in one month." },
  ],
  tools: ["Cursor", "Claude CLI", "Codex CLI", "Cursor CLI", "Antigravity", "LangGraph", "LangChain"],
};

/** Illustrative agent run shown in the animated terminal. */
export const agentRun = [
  { t: "cmd", text: "ara run --input product.json" },
  { t: "dim", text: "› loading prompt framework" },
  { t: "dim", text: "› graph: plan → draft → review → export" },
  { t: "step", text: "planner", status: "requirements outlined" },
  { t: "step", text: "srd_writer", status: "SRD.md generated" },
  { t: "step", text: "test_gen", status: "test cases generated" },
  { t: "step", text: "copywriter", status: "descriptions generated" },
  { t: "ok", text: "✔ run complete — artifacts exported" },
] as const;

export const flow = [
  { name: "Client", tech: "React · Flutter" },
  { name: "API", tech: "Node · Go · GraphQL" },
  { name: "Async", tech: "SQS · Lambda · Step Fn" },
  { name: "Data", tech: "PostgreSQL" },
];

export const reasons = [
  {
    title: "Lead-Driven Delivery",
    body: "I own the full lifecycle — planning sprints in Linear, reviewing code, mentoring juniors, and shipping production-ready platforms on tight timelines.",
  },
  {
    title: "Performance & Precision",
    body: "Concurrency control, caching, indexing and query tuning that keep transaction-heavy systems fast, consistent and duplicate-free.",
  },
  {
    title: "Observable by Default",
    body: "OpenTelemetry tracing, Datadog logging and alerting, and Flipt feature flags so every release is measurable and every incident is found fast.",
  },
];

export const skills = [
  { group: "Frontend", items: ["React.js", "TypeScript", "Redux", "Zustand", "Tailwind CSS", "Playwright"] },
  { group: "Backend & Data", items: ["Node.js", "Express.js", "Go (Golang)", "GraphQL", "Python", "PostgreSQL", "Query Tuning & Indexing"] },
  { group: "AI & Agents", items: ["LangGraph", "LangChain", "LLM Pipelines", "PyTorch", "AI Tooling"] },
  { group: "Cloud & DevOps", items: ["AWS Lambda / EC2 / RDS", "SQS & Step Functions", "Elastic Beanstalk", "Terraform", "CI/CD"] },
  { group: "Observability & Security", items: ["OpenTelemetry", "Datadog", "Flipt", "WAF & Rate Limiting", "Load Balancing", "Bot Mitigation"] },
];

export const tools = [
  "React", "Node.js", "TypeScript", "Go", "GraphQL", "PostgreSQL", "AWS", "Terraform",
  "LangGraph", "OpenTelemetry", "Datadog", "Playwright", "Cursor", "Claude CLI", "Codex CLI", "Linear",
];

export const faqs = [
  {
    q: "What kind of products do you build?",
    a: "Scalable full-stack web applications across e-commerce, SaaS and AI-driven platforms — multi-site storefronts with POS, referral and rewards systems, cross-platform mobile apps, and LLM agent platforms.",
  },
  {
    q: "How do you keep systems reliable under heavy traffic?",
    a: "Concurrency control to prevent duplicate transactions, WebSockets for real-time payment status, retry logic and fault tolerance, plus caching and indexing strategies that improved data retrieval by up to 40%.",
  },
  {
    q: "Do you lead teams or work solo?",
    a: "Both. As Developer Lead at Brightspot I run sprints, coordinate with product, QA and design, review code and mentor juniors — and I stay hands-on in the codebase.",
  },
  {
    q: "How do you use AI in your workflow?",
    a: "I build AI agents with LangGraph and LLM pipelines, and use tools like Cursor, Claude CLI and Codex CLI to accelerate delivery — SpotMI shipped in a month with AI-assisted development.",
  },
];
