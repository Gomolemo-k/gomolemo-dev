export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string[];
  tags: string[];
  href: string;
  linkLabel?: string;
  secondaryLink?: { label: string; href: string };
  image?: string;
  logo?: string;
  screenshots?: string[];
  highlights: { label: string; detail: string }[];
  techStack: { category: string; items: string[] }[];
  roleSummary: string;
  role: string;
  video?: string;
}

export const projects: Project[] = [
  {
    slug: "myself-pilot",
    title: "MySelf Pilot",
    subtitle: "The Hub for Autonomous Mobility",
    description:
      "Unified operations platform connecting autonomous taxi companies, delivery fleets, logistics operators, and city transit systems with live fleet monitoring, remote command and dispatch, smart charging, route optimization, and OTA updates all managed from a single hub.",
    longDescription: [
      "MySelf Pilot is a production grade platform that connects autonomous mobility operators into a single ecosystem. Autonomous taxi companies, delivery fleets, logistics operators, fleet managers, and city transport systems join the same hub so vehicles, riders, and data flow freely across the entire network without complex integrations.",
      "Operators run their whole operation from one command center with live fleet monitoring with remote dispatch and scheduling, automated smart charging and autonomous parking across operational zones, route optimization with a unified cross-operator tariff layer, and telemetry-driven insights with over-the-air updates. The platform scales from a single city fleet to a global network of operators and vehicle types.",
      "A GitHub integrated protocol management system provides version tracking, document rendering, threaded discussions, voting, proposals, and bidirectional repository synchronisation. The platform also integrates multi provider AI capabilities via the Vercel AI SDK for chat, image generation, and text processing workflows.",
      "Built with Next.js App Router using server actions and Drizzle ORM on Neon PostgreSQL, with Better Auth supporting Google OAuth and credentials across 8 internationalised locales. Deployed via Docker standalone builds with Dokploy for production orchestration.",
    ],
    tags: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Drizzle ORM",
      "Stripe",
      "Better Auth",
      "Vercel AI SDK",
      "Tailwind CSS v4",
      "Docker / Dokploy",
    ],
    href: "https://myselfpilot.com",
    image: "/project/myselfpilot/myselfpilot-homepage.png",
    logo: "/logos/myselfpilot/myselfpilot-logo.png",
    highlights: [
      {
        label: "Fleet Operations",
        detail:
          "Live fleet monitoring with a remote command center for real time vehicle tracking, mission dispatch, and scheduling across an entire autonomous fleet.",
      },
      {
        label: "AI Integration",
        detail:
          "Multi provider AI (OpenAI, DeepSeek, Google, Fireworks, Replicate, Fal) via Vercel AI SDK for chat, image generation, and text processing.",
      },
      {
        label: "GitHub Sync",
        detail:
          "Protocol management with version tracking, threaded discussions, voting, proposals, and bidirectional repository synchronisation via Octokit.",
      },
      {
        label: "Mobility & Traffic",
        detail:
          "Smart charging and autonomous parking management, route optimization, and a unified cross-operator tariff layer for consistent fare handling.",
      },
    ],
    techStack: [
      {
        category: "Framework",
        items: ["Next.js 16 (App Router)", "React 19", "TypeScript"],
      },
      {
        category: "Styling",
        items: ["Tailwind CSS v4", "Radix UI", "shadcn/ui", "Framer Motion"],
      },
      {
        category: "Database",
        items: ["PostgreSQL", "Drizzle ORM", "Neon"],
      },
      {
        category: "Auth",
        items: ["Better Auth", "Google OAuth", "Credentials"],
      },
      {
        category: "Payments",
        items: ["Stripe", "Customer Portal", "Webhooks"],
      },
      {
        category: "AI",
        items: [
          "Vercel AI SDK",
          "OpenAI",
          "DeepSeek",
          "Google Gemini",
          "Fireworks",
          "Replicate",
          "Fal",
        ],
      },
      {
        category: "DevOps",
        items: ["Docker", "Dokploy", "CI/CD"],
      },
    ],
    roleSummary: "Sole full stack developer & architect",
    role: "Sole full stack developer and architect — designed the unified operations hub from the fleet command center to the tariff layer, built every feature, managed infrastructure, and owned the full development lifecycle end to end.",
  },
  {
    slug: "myselfpilot-mobile",
    title: "MyselfPilot Mobile",
    subtitle: "Passenger App Prototype for an Autonomous Mobility Platform",
    description:
      "A cross-platform ride-booking prototype with secure sign-in, maps, ride requests and in-car control previews.",
    longDescription: [
      "MyselfPilot Mobile gives passengers one place to request rides, view their trip history and manage their account. It runs on iOS, Android and web with Expo and connects to the MyselfPilot API.",
      "Email and Google sign-in use secure sessions stored with SecureStore on mobile, with authentication state managed in Context. Passengers can set current-location pickup on a map, choose between Standard and XL ride options, review demo trip history, update their profile and photo, and delete their account.",
      "In-car control previews show climate, audio, window and casting controls in a passenger-friendly interface. Handling sign-in across platforms, secure sessions, location permissions, API fallbacks and map setup were the main engineering challenges.",
      "This is a prototype built with demo data only. Live dispatch, payments, real vehicle control and live trip tracking are not connected. Next steps are real booking endpoints, fare calculation, payments, push notifications and live trip tracking.",
    ],
    tags: [
      "React Native",
      "Expo",
      "Expo Router",
      "TypeScript",
      "Google Maps",
      "REST APIs",
    ],
    href: "https://github.com/Germangalia/myselfpilot-mobile",
    linkLabel: "GitHub",
    image: "/project/myselfpilot-mobile/card-preview.svg",
    logo: "/logos/myselfpilot/myselfpilot-logo.png",
    screenshots: [
      "/project/myselfpilot-mobile/sign-in.svg",
      "/project/myselfpilot-mobile/book-ride.svg",
      "/project/myselfpilot-mobile/trip-history.svg",
      "/project/myselfpilot-mobile/in-car-controls.svg",
    ],
    highlights: [
      {
        label: "Authentication",
        detail:
          "Email and Google sign-in with secure sessions via SecureStore on mobile and Context-based authentication state.",
      },
      {
        label: "Ride Booking",
        detail:
          "Current-location pickup and maps, Standard and XL ride options, and ride requests with API fallbacks.",
      },
      {
        label: "Account & Demo Trips",
        detail:
          "Profile management, photo uploads, account deletion, and locally stored demo trip history.",
      },
      {
        label: "In-Car Previews",
        detail:
          "Previews of climate, audio, window and casting controls — demo only, with no live vehicle connection.",
      },
    ],
    techStack: [
      {
        category: "Mobile",
        items: ["React Native", "Expo", "Expo Router", "TypeScript"],
      },
      {
        category: "Maps & Location",
        items: ["Google Maps", "Expo Location", "Current-location pickup"],
      },
      {
        category: "API & State",
        items: ["REST APIs", "React Context", "SecureStore", "Local storage"],
      },
      {
        category: "Authentication",
        items: ["Email sign-in", "Google sign-in", "Secure sessions"],
      },
    ],
    roleSummary: "Sole mobile developer",
    role: "I built the mobile interface, API integration, authentication, location features, state management and build configuration.",
  },
  {
    slug: "axons-protocol",
    title: "AXONS Protocol",
    subtitle: "Secure IoT Standard, Consortium Platform & AI Tooling",
    description:
      "Open, security-first protocol standard for real time IoT communication built on TLS 1.3, mTLS, and Ed25519, with a consortium platform hosting the live specification, an n8n-powered RAG protocol assistant, compliance tooling, and a published AI agent skill registry.",
    longDescription: [
      "AXONS (Advanced eXchange Open Nodes Security) is an open, security-first protocol standard for real time IoT communication. Built on TLS 1.3, mutual TLS, WebSocket, JSON-RPC 2.0, and Ed25519 signatures, it unifies peer-to-peer, client-to-server, and server-to-server topologies into a single battle tested standard — from edge devices to global cloud federations.",
      "The website is the official consortium platform hosting the full protocol specification as a documentation site built with Fumadocs MDX, supporting versioning, full text search, and multi section navigation. Consortium membership provides voting rights in technical decisions, early access to draft specifications, working group participation, and proposal submission with bidirectional GitHub synchronisation.",
      "The AI Protocol Assistant is a RAG powered Q&A chatbot that answers exclusively about the AXONS protocol using Orama vector embeddings for semantic document search, n8n workflow orchestration, and Google Gemini 2.0 Flash for context aware, citation-backed responses. The platform also includes a general AI chat with multi model support (GPT-4o, DeepSeek R1, Perplexity), an AI image generation playground, and a compliance testing suite with a full certification engine.",
      "A companion AI Agent Skill Registry published on the verified skills.sh ecosystem encodes core protocol standards — TLS 1.3, WebSockets, Ed25519, PKI, OAuth 2.0, and JSON-RPC — into machine executable skill definitions for AI coding agents. Eight role based agents generate protocol compliant TLS configurations, WebSocket implementations, audit logging systems, and certification test suites, installable via npx skills add Germangalia/axons-agents-skills.",
      "Additional capabilities include an MCP (Model Context Protocol) server exposing protocol resources and tools, a blog and newsletter system using NocoDB CMS with React Email and Resend automations, a user dashboard with account management and support tickets, and a complete admin panel. The entire platform is internationalised across 8 languages (EN, ZH, AR, ES, FR, KO, JA, DE) using next-intl.",
    ],
    tags: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Drizzle ORM",
      "Stripe",
      "Better Auth",
      "Vercel AI SDK",
      "Tailwind CSS v4",
      "Fumadocs / MDX",
      "n8n",
      "Orama",
      "Docker / Dokploy",
    ],
    href: "https://axonsprotocol.com",
    secondaryLink: {
      label: "AI Skill Registry",
      href: "https://www.skills.sh/germangalia/axons-agents-skills",
    },
    image: "/project/axons/axons-homepage.png",
    logo: "/logos/axons/axons-green.logo.png",
    video: "/project/aichatbot/AIchatbot.mp4",
    highlights: [
      {
        label: "AI Protocol Assistant",
        detail:
          "RAG powered chatbot restricted to the AXONS specification, using Orama vector embeddings, n8n workflow orchestration, and Google Gemini 2.0 Flash for citation-backed answers with streaming responses.",
      },
      {
        label: "AI Agent Skill Registry",
        detail:
          "Machine executable protocol skill definitions published on skills.sh, with 8 role based AI agents generating protocol compliant configurations, implementations, and test suites via npx.",
      },
      {
        label: "Compliance Certification",
        detail:
          "Full certification engine for protocol conformance testing, with automated test suites and compliance certificate generation.",
      },
      {
        label: "GitHub Synced Proposals",
        detail:
          "Versioned protocol documents, threaded discussions, voting, proposals, and bidirectional repository synchronisation via the Octokit API.",
      },
      {
        label: "MCP Server",
        detail:
          "Model Context Protocol server exposing protocol resources and tools, with full audit logging, session tracking, and chat persistence.",
      },
      {
        label: "8 Language i18n",
        detail:
          "Complete UI translation across English, Chinese, Arabic, Spanish, French, Korean, Japanese, and German with next-intl.",
      },
    ],
    techStack: [
      {
        category: "Framework",
        items: ["Next.js 16 (App Router)", "React 19", "TypeScript 5.8"],
      },
      {
        category: "Styling",
        items: [
          "Tailwind CSS v4",
          "Radix UI",
          "shadcn/ui",
          "Framer Motion",
        ],
      },
      {
        category: "Database",
        items: ["PostgreSQL", "Drizzle ORM (18 migrations)", "Neon"],
      },
      {
        category: "Auth",
        items: ["Better Auth", "Google OAuth", "Microsoft OAuth", "Apple OAuth"],
      },
      {
        category: "Payments",
        items: ["Stripe", "Subscriptions", "One time", "Customer Portal"],
      },
      {
        category: "AI / LLM",
        items: [
          "Vercel AI SDK",
          "OpenAI",
          "Google Gemini",
          "DeepSeek",
          "OpenRouter",
        ],
      },
      {
        category: "RAG & Workflow",
        items: ["Orama (Vector Embeddings)", "Semantic Search", "n8n"],
      },
      {
        category: "AI Agent Skills",
        items: ["Fumadocs MDX", "skills.sh", "Multi Agent Architecture"],
      },
      {
        category: "CMS",
        items: ["NocoDB", "Fumadocs MDX"],
      },
      {
        category: "Email",
        items: ["React Email", "Resend"],
      },
      {
        category: "i18n",
        items: ["next-intl (8 locales)"],
      },
      {
        category: "Infrastructure",
        items: ["Docker", "Dokploy", "Cloudflare R2", "Biome"],
      },
    ],
    roleSummary: "Sole full stack developer & architect",
    role: "Sole full stack developer and architect — owned every layer independently, from backend services and the protocol specification to the RAG chatbot, compliance engine, MCP server, AI agent skill registry, and deployment, including 170+ reusable components.",
  },
  {
    slug: "open-cav-alliance",
    title: "Open CAV Alliance",
    subtitle: "Ready Made Protocols for Connected & Automated Vehicles",
    description:
      "Platform for the Connected and Autonomous Vehicle Alliance, publishing three ready made CAV protocols OCAVM short range vehicle mesh, OCAVS vehicle-to-server management, and OCAVI platform-to-platform interoperability with developer certification, AI assistance, and community tooling.",
    longDescription: [
      "Open CAV Alliance is the home of the Connected and Autonomous Vehicle Alliance, an organization publishing ready made protocols for connected and automated vehicles. It ships three open standards: OCAVM for short-range vehicle-to-vehicle mesh and vehicle-to-infrastructure communication, OCAVS for secure vehicle-to-server management, and OCAVI for platform-to-platform interoperability across cities, operators, and service providers.",
      "A GitHub synced protocol management system provides versioning, document browsing, threaded commenting, voting, proposals, and issue tracking with bidirectional repository synchronisation. The alliance experience spans community features like member directories and discussion forums, events and meetings management, and a developer certification and compliance tracking system.",
      "AI capabilities include a multi model chatbot (GPT-4o, DeepSeek R1) with streaming, source citations, and reasoning display; multi provider image generation (Replicate, OpenAI, Fireworks, Fal.ai); and AI powered web content analysis using Firecrawl. A support ticket system is powered by Aidbase.",
      "Content is managed through Fumadocs MDX for documentation and changelog, and NocoDB as a headless CMS for blog and news content. A bi weekly newsletter system automates content compilation and delivery via Resend with React Email templates. The platform is fully internationalised across 8 languages and includes 10+ analytics providers with environment based toggling.",
    ],
    tags: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Drizzle ORM",
      "Stripe",
      "Better Auth",
      "Vercel AI SDK",
      "Tailwind CSS v4",
      "Radix UI / shadcn/ui",
      "Fumadocs / MDX",
      "n8n",
      "Resend",
      "NocoDB",
      "Orama",
      "Firecrawl",
      "Google Gemini",
      "Docker / Dokploy",
      "Cloudflare R2",
    ],
    href: "https://opencavalliance.com",
    image: "/project/opencav/opencav-homepage.png",
    logo: "/logos/opencav/new-logo.png",
    highlights: [
      {
        label: "Provider Abstraction",
        detail:
          "Mail, payment, newsletter, and storage all use interchangeable provider interfaces — swap Resend for Beehiiv without changing business logic.",
      },
      {
        label: "AI Chat Assistant",
        detail:
          "Multi model chatbot with streaming, source citations, and reasoning display. Supports GPT-4o and DeepSeek R1 with web search integration.",
      },
      {
        label: "GitHub Synced Protocols",
        detail:
          "Protocol management with versioning, document browsing, threaded commenting, voting, proposals, and issue tracking synced bidirectionally via GitHub.",
      },
      {
        label: "Analytics Suite",
        detail:
          "10+ analytics providers (Google, Umami, Plausible, PostHog, Clarity, Vercel, OpenPanel, Seline, DataFast) with environment based toggling from a single entry point.",
      },
      {
        label: "Multi Platform Deploy",
        detail:
          "Docker multi stage build for Dokploy, Vercel hosting with cron jobs, Cloudflare Workers via OpenNext.js, and GitHub Actions CI/CD.",
      },
    ],
    techStack: [
      {
        category: "Framework",
        items: ["Next.js 16 (App Router)", "React 19", "TypeScript 5.8"],
      },
      {
        category: "Styling",
        items: ["Tailwind CSS v4", "Radix UI", "shadcn/ui", "Motion (Framer Motion)"],
      },
      {
        category: "Database",
        items: ["PostgreSQL", "Drizzle ORM (15 tables)", "Drizzle Kit"],
      },
      {
        category: "Auth",
        items: ["Better Auth", "GitHub OAuth", "Google OAuth", "Microsoft OAuth", "Apple OAuth"],
      },
      {
        category: "Payments",
        items: ["Stripe", "Subscriptions", "Checkout Sessions", "Customer Portal"],
      },
      {
        category: "AI / LLM",
        items: [
          "Vercel AI SDK v5",
          "OpenAI",
          "Google AI",
          "DeepSeek",
          "Replicate",
          "Fal.ai",
          "Fireworks",
          "OpenRouter",
          "Firecrawl",
        ],
      },
      {
        category: "Search",
        items: ["Orama", "Fuse.js"],
      },
      {
        category: "Email",
        items: ["React Email", "Resend"],
      },
      {
        category: "CMS & Content",
        items: ["Fumadocs MDX", "NocoDB"],
      },
      {
        category: "i18n",
        items: ["next-intl (8 locales)"],
      },
      {
        category: "State & UI",
        items: ["Zustand", "TanStack Query", "TanStack Table", "Recharts"],
      },
      {
        category: "Infrastructure",
        items: [
          "Docker (multi stage)",
          "Vercel",
          "Cloudflare Workers",
          "Cloudflare R2",
          "GitHub Actions",
          "Biome",
        ],
      },
    ],
    roleSummary: "Sole full stack developer & architect",
    role: "Full stack developer and sole contributor — designed the system architecture around the three protocol standards with provider abstraction patterns, built every feature from the protocol registry to AI tooling, and managed multi platform deployments across Docker, Vercel, and Cloudflare.",
  },
];
