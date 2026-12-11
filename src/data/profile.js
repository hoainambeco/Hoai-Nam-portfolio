// ─────────────────────────────────────────────────────────────────────────────
// Single source of truth: the portfolio and the CV page both read from here.
// English is the source; Vietnamese overrides live in profile.vi.js, keyed by
// id, and are merged in by localize.js.
// ─────────────────────────────────────────────────────────────────────────────

export const PROFILE = {
  name: 'Nguyen Hoai Nam',
  nameNative: 'Nguyễn Hoài Nam',
  intro:
    'Software & AI Platform Engineer in Ha Noi. I build NestJS & Kafka backend systems and multi-tenant AI agent infrastructure (MCP, LLM gateways, hybrid RAG).',
  focus: 'Distributed Systems, AI Agents & Microservices',
  role: 'Software & AI Platform Engineer',
  tagline: 'Backend & Distributed Systems | AI Agent Infrastructure | Full-Stack',
  portfolioUrl: 'https://hoainambeco.github.io/Hoai-Nam-portfolio/',
  location: 'Ha Noi, Vietnam',
  timezone: 'ICT (UTC+7)',
  email: 'namxg1@gmail.com',
  phone: '+84 383 337 842',
  available: true,
  availability: 'Open to Software & AI Platform engineering roles',
  since: 2022,
  bio: [
    'Software & AI Platform Engineer with 4+ years of experience building Node.js/NestJS microservices, Kafka event pipelines, Redis Cluster, and Elasticsearch.',
    'Hands-on with production AI agent infrastructure, including multi-tenant MCP servers, multi-provider LLM gateways with failover, credit billing, and Qdrant hybrid RAG.',
    'Comfortable owning features end-to-end across React, Next.js, TypeScript, Docker, and AWS.',
  ],
};

export const SOCIALS = [
  { id: 'github', label: 'GitHub', handle: 'github.com/hoainambeco', href: 'https://github.com/hoainambeco' },
  { id: 'linkedin', label: 'LinkedIn', handle: 'linkedin.com/in/namnguyen1024', href: 'https://www.linkedin.com/in/namnguyen1024/' },
  { id: 'email', label: 'Email', handle: 'namxg1@gmail.com', href: 'mailto:namxg1@gmail.com' },
];

export const EDUCATION = [
  {
    id: 'utc',
    period: '2020 - 2025',
    school: 'University of Transport and Communications (UTC)',
    degree: 'Bachelor of Information Technology',
    note: 'Good',
  },
  {
    id: 'fpt',
    period: '2020 - 2022',
    school: 'FPT Polytechnic College',
    degree: 'Diploma in Mobile Programming',
    note: 'Graduated with Distinction',
  },
];

export const SKILL_GROUPS = [
  {
    key: 'programming',
    label: 'Languages',
    summary:
      'Languages used in production across backend, frontend, databases, and smart contracts.',
    items: ['TypeScript', 'JavaScript', 'SQL / PL/SQL', 'Solidity', 'Move', 'HTML / CSS'],
  },
  {
    key: 'backend',
    label: 'Backend & Distributed Systems',
    summary:
      '4+ years building production APIs and distributed backends in Node.js and TypeScript, using NestJS microservices, Kafka (Saga/CQRS), WebSockets, and BullMQ.',
    items: [
      'Node.js',
      'NestJS (Express / Fastify)',
      'Microservices',
      'Kafka (Saga / CQRS)',
      'BullMQ / Bull',
      'REST / GraphQL',
      'WebSockets',
      'Kong API Gateway',
    ],
  },
  {
    key: 'ai',
    label: 'AI / LLM & Agent Infrastructure',
    summary:
      'Production AI platform work: multi-tenant MCP servers, multi-provider LLM gateways with failover and quota rotation, hybrid RAG, credit metering, and guardrails.',
    items: [
      'MCP (Model Context Protocol)',
      'LLM Gateway & Failover',
      'OpenAI / Claude / Gemini APIs',
      'Vercel AI SDK',
      'Hybrid RAG',
      'Qdrant',
      'pgvector',
      'LangChain',
      'Tool Calling & Guardrails',
    ],
  },
  {
    key: 'data',
    label: 'Databases, Caching & Search',
    summary:
      'Relational and NoSQL storage, Redis Cluster caching, and real-time search sync with Elasticsearch and OpenSearch.',
    items: [
      'PostgreSQL',
      'MongoDB',
      'MySQL',
      'Oracle PL/SQL',
      'Redis Cluster',
      'Elasticsearch',
      'OpenSearch',
      'SQLite / TypeORM',
    ],
  },
  {
    key: 'aitools',
    label: 'AI Coding Tools',
    summary:
      'Daily development with coding CLIs and editor assistants for implementation, refactoring, review, and testing.',
    items: ['Claude Code', 'Codex', 'Gemini', 'OpenCode', 'GitHub Copilot'],
  },
  {
    key: 'devops',
    label: 'DevOps & Cloud',
    summary:
      'Dockerized deployments, CI/CD pipelines with GitHub Actions and GitLab Runner, AWS operations, and Nginx reverse proxies.',
    items: [
      'Docker',
      'AWS (EC2, ECR, S3, CloudWatch)',
      'GitHub Actions',
      'GitLab CI/CD',
      'Nginx',
      'Linux',
    ],
  },
  {
    key: 'frontend',
    label: 'Frontend & Web',
    summary:
      'Type-safe SPA and SSR interfaces built with React and Next.js, including admin consoles, traffic dashboards, and embeddable SDKs.',
    items: [
      'React.js',
      'Next.js',
      'TanStack Query',
      'Zustand / Redux',
      'TailwindCSS',
      'Vite',
    ],
  },
  {
    key: 'blockchain',
    label: 'Blockchain / Web3',
    summary:
      'Smart contracts deployed on BNB Chain and Aptos/Movement with Merkle-proof reward claims and off-chain payout workers.',
    items: [
      'Solidity',
      'Move (Aptos / Movement)',
      'Ethers.js / Web3.js',
      'Merkle-Proof Claims',
      'BNB Chain',
      'Telegram MiniApp',
    ],
  },
  {
    key: 'languages',
    label: 'Spoken Languages',
    summary:
      'Working proficiency in English for technical specs, code reviews, and cross-team communication.',
    items: ['English (Professional Working Proficiency)'],
  },
];

export const PROJECTS = [
  {
    id: 'sotaagents',
    name: 'SotaAgents',
    org: 'SotaTek JSC',
    sub: 'Multi-tenant Enterprise AI Platform',
    period: '04/2026 - Present',
    role: 'Software & AI Platform Engineer',
    duties: [
      'Own the core agent-platform architecture for 10+ enterprise organizations.',
      'Build bidirectional MCP servers, dynamic app tool catalogs, and per-turn credit billing.',
      'Enforce multi-tenant security with manifest permissions, workspace RBAC, and audit logs.',
      'Deliver NestJS backend services and React/Next.js interfaces on AWS and Docker.',
    ],
    featured: true,
    cvFeatured: false,
    link: 'https://sotaagents.ai/',
    summary:
      'Multi-tenant enterprise AI workspace serving 10+ organizations, unifying Claude, GPT, and Gemini with hybrid RAG, installable apps, and bidirectional MCP tools.',
    metrics: [
      { value: '10+ orgs', label: 'Multi-tenant isolation & billing' },
      { value: '2-way MCP', label: 'Inbound & outbound tool bridge' },
      { value: '60s HMAC', label: 'Single-use signed embed tickets' },
    ],
    highlights: [
      {
        title: 'Multi-model chat',
        text: 'Claude, GPT, and Gemini in one workspace. Admins choose which models the organization can use and set the default.',
      },
      {
        title: 'Grounded answers',
        text: 'Knowledge Base search mixes vector and full-text retrieval and cites its sources. Drive, OneDrive, and SharePoint sync in.',
      },
      {
        title: 'App platform',
        text: 'Versioned apps add tools, skills, and native UI through a manifest, run on their own backends, and ship Staging -> Production -> App Store.',
      },
      {
        title: 'MCP both ways',
        text: 'Workspaces plug in MCP servers such as Linear, Notion, Slack, and GitHub, and external agents can call platform tools over MCP.',
      },
      {
        title: 'Guardrails',
        text: 'Blocks prompt injection and jailbreaks, masks personal data, and screens tool and document output before the model uses it.',
      },
      {
        title: 'Embed anywhere',
        text: 'A public chat widget, or an Embed SDK running inside a partner portal on HMAC-signed, single-use 60-second tickets.',
      },
      {
        title: 'Office output',
        text: 'Generates Word, Excel, PDF, and PowerPoint files, diagrams, images, and small sites straight from a chat message.',
      },
      {
        title: 'Enterprise controls',
        text: 'Organizations and workspaces with role-based access, per-turn credit accounting, and audit logs.',
      },
    ],
    bullets: [
      'Built a multi-tenant MCP server exposing Qdrant hybrid RAG and dynamic app tool catalogs for 10+ organizations.',
      'Implemented per-turn credit billing tracking model usage and RAG retrieval, with CSV exports for reconciliation.',
      'Secured third-party app execution using manifest permission grants, 60s HMAC-signed embed tickets, and strict tool schema checks.',
      'Built cascading tenant deletion across workspaces, chats, MCP registries, and billing records with audit logs and RBAC checks.',
    ],
    tech: [
      'NestJS (Fastify)',
      'MCP',
      'Qdrant',
      'Vercel AI SDK',
      'MongoDB',
      'Redis',
      'BullMQ',
      'React.js',
      'TanStack Query',
      'Zustand',
      'Zod',
      'AWS S3',
    ],
  },
  {
    id: 'llm-gateway',
    name: 'LLM Gateway Proxy',
    org: 'Personal Project',
    sub: 'Self-hosted Multi-Provider LLM Gateway',
    period: '09/2026 - Present',
    role: 'Creator & Sole Developer',
    duties: [
      'Sole author handling design, implementation, tests, documentation, and releases.',
      'Built both the NestJS proxy gateway and its embedded React monitoring console.',
      'Automated Docker image builds to GHCR via GitHub Actions.',
    ],
    features: [
      'One endpoint exposing OpenAI-, Anthropic-, and Gemini-compatible APIs.',
      'Regex model routing and dynamic model discovery across 4 upstreams.',
      'Credential pool with round-robin/sticky selection, 429 cooldown, and cross-provider failover.',
      'Hashed RBAC API keys with in-memory validation cache.',
      'Embedded web console for quota and live traffic.',
    ],
    featured: true,
    cvFeatured: true,
    link: 'https://github.com/hoainambeco/llm-gateway-proxy',
    summary:
      'Self-hosted NestJS + Fastify gateway exposing unified OpenAI, Anthropic, and Gemini APIs across 4 LLM providers with regex routing and automatic failover.',
    metrics: [
      { value: '4 upstreams', label: 'OpenAI, Claude, Gemini & Copilot' },
      { value: '<1ms cache', label: 'In-memory RBAC key validation' },
      { value: '429 failover', label: 'Cooldown & OAuth pool rotation' },
    ],
    bullets: [
      'Built a NestJS (Fastify) LLM proxy unifying OpenAI, Claude, Gemini, and GitHub Copilot behind compatible APIs with <5ms routing overhead.',
      'Implemented credential pooling with round-robin/sticky routing, automatic OAuth refresh, 429 cooldowns, and cross-provider failover.',
      'Added hashed RBAC API keys on SQLite/TypeORM with <1ms in-memory caching and an embedded React console for live traffic and quotas.',
      'Set up GitHub Actions for type-checking, migration checks, and multi-stage Docker releases to GHCR.',
    ],
    tech: [
      'NestJS',
      'Fastify',
      'TypeScript',
      'TypeORM',
      'SQLite',
      'WebSockets',
      'React.js',
      'Vite',
      'Docker',
      'GitHub Actions',
    ],
  },
  {
    id: 'careerviet',
    name: 'CareerViet',
    org: 'IGB Soft JSC',
    sub: 'Recruitment Platform (Microservices Migration)',
    period: '04/2025 - 04/2026',
    role: 'Backend Engineer',
    duties: [
      'Led the strangler-fig migration from the PHP monolith to NestJS microservices.',
      'Defined service boundaries and built backend services behind Kong Gateway.',
      'Implemented Kafka Saga workflows, Solr-to-Elasticsearch migration, and Redis Cluster caching.',
    ],
    features: [
      'Job search on Elasticsearch, synced in real time across three databases.',
      'Job listings and applications for candidates and employers.',
      'Cross-database consistency (PostgreSQL, MongoDB, Oracle) using Saga transactions.',
      'Centralized API routing and rate limiting through Kong Gateway.',
    ],
    featured: true,
    cvFeatured: false,
    link: 'https://careerviet.vn/',
    summary:
      'Migration of a legacy PHP monolith into 12+ NestJS microservices serving 5M+ candidates, 25K+ employers, and 2M+ annual job listings and applications.',
    metrics: [
      { value: '12+ services', label: 'Decomposed behind Kong Gateway' },
      { value: '~35% faster', label: 'p95 job search on Elasticsearch' },
      { value: '~40% offload', label: 'Primary DB reads via Redis Cluster' },
    ],
    bullets: [
      'Split a legacy PHP monolith into 12+ NestJS microservices behind Kong Gateway for 5M+ candidates and 25K+ employers.',
      'Built Kafka Saga workflows to keep writes consistent across PostgreSQL, MongoDB, and Oracle PL/SQL without cross-DB locks.',
      'Migrated job search from Apache Solr to Elasticsearch with real-time sync, cutting p95 search latency by ~35%.',
      'Added Redis Cluster caching and Kong rate limiting, reducing primary database read load by ~40%.',
    ],
    tech: [
      'NestJS',
      'Microservices',
      'Kafka (Saga)',
      'Redis Cluster',
      'Elasticsearch',
      'PostgreSQL',
      'MongoDB',
      'Oracle PL/SQL',
      'Kong Gateway',
      'Docker',
    ],
  },
  {
    id: 'acanet',
    name: 'Acanet',
    org: 'DATH Solutions JSC',
    sub: 'SocialFi & Telegram MiniApp',
    period: '07/2024 - 04/2025',
    role: 'Full-Stack & Blockchain Engineer',
    duties: [
      'Owned the backend and smart contracts end to end.',
      'Built the Telegram MiniApp with Next.js and the NestJS API behind it.',
      'Wrote and deployed Solidity (BNB Chain) and Move (Aptos/Movement) contracts.',
    ],
    features: [
      'Telegram MiniApp sign-in using signed initData.',
      'Social feed, quests, and multi-tier referral tracking.',
      'Batched token payouts with anti-sybil checks and a points-to-ACN ledger.',
      'On-chain airdrop claims verified by Merkle proofs, with live claim status over WebSockets.',
    ],
    featured: false,
    cvFeatured: false,
    link: '',
    award: 'Runner-up, Movement Olympus Hackathon',
    awardLink:
      'https://movementlabs.notion.site/Olympus-Hackathon-Finalists-588d4533f53a4a32b0a67f7cb9846452',
    summary:
      'SocialFi app and Telegram MiniApp for ACN airdrop campaigns, with quests, referrals, and Merkle-proof on-chain claims on BNB Chain and Aptos/Movement.',
    bullets: [
      'Built the SocialFi backend and Telegram MiniApp (NestJS, Next.js, PostgreSQL, OpenSearch) with signed initData auth, quests, and referral tracking.',
      'Implemented idempotent Bull/Redis queues for batched token payouts and anti-sybil checks, streaming live claim status over WebSockets.',
      'Wrote and deployed Solidity (BNB Chain) and Move (Aptos/Movement) smart contracts using Merkle proofs to keep claim gas costs low.',
    ],
    tech: [
      'NestJS',
      'Next.js',
      'Solidity',
      'Move (Aptos)',
      'PostgreSQL',
      'OpenSearch',
      'Bull / Redis',
      'WebSockets',
      'AWS (EC2, ECR, S3)',
    ],
  },
  {
    id: 'boffice',
    name: 'BOffice',
    org: 'Bytesoft Vietnam JSC',
    sub: 'Enterprise Operations Suite',
    period: '07/2022 - 07/2024',
    role: 'Backend Engineer',
    duties: [
      'Developed core backend services for recruitment, timekeeping, and document modules.',
      'Wrote OpenAPI/Swagger contracts and WebSocket notifications.',
      'Automated Docker, Nginx, and GitLab CI/CD deployments on Linux servers.',
    ],
    features: [
      'Recruitment management.',
      'Attendance and timekeeping.',
      'Document workflows.',
      'Real-time notifications.',
    ],
    featured: false,
    cvFeatured: false,
    link: 'https://boffice.bytesoft.vn/',
    summary:
      'Multi-module enterprise ERP backend covering recruitment, attendance, and document workflows for domestic and international clients.',
    bullets: [
      'Built NestJS, MySQL, and Redis backend services for recruitment, attendance, and document workflows with WebSocket notifications.',
      'Set up Docker, Nginx, and GitLab CI/CD pipelines for automated Linux production deployments.',
    ],
    tech: ['NestJS', 'MySQL', 'Redis', 'WebSockets', 'React.js', 'Docker', 'Nginx', 'GitLab CI'],
  },
  {
    id: 'bvote',
    name: 'Bvote',
    org: 'Bytesoft Vietnam JSC',
    sub: 'Real-Time Shareholder Voting Platform',
    period: '10/2022 - 07/2024',
    role: 'Full-Stack Engineer',
    duties: [
      'Built both the Node.js/Express API and the React frontend.',
      'Implemented role-based access control and auditable ballot workflows.',
      'Set up live tallying with Socket.io + Redis and deployments with Docker, Nginx, and GitLab Runner.',
    ],
    features: [
      'Online General Meeting of Shareholders (GMS) voting.',
      'Real-time ballot tallying.',
      'Role-based access for shareholders and organizers.',
      'Auditable ballot records.',
    ],
    featured: false,
    cvFeatured: false,
    link: 'https://bvote.vn/',
    summary:
      'Online General Meeting of Shareholders (GMS) voting platform with real-time ballot tallying.',
    bullets: [
      'Built an online shareholder voting platform on Node.js, Express, MongoDB, and React with RBAC and auditable ballot records.',
      'Added real-time vote tallying using Socket.io and Redis, deployed via Docker, Nginx, and GitLab Runner.',
    ],
    tech: ['Node.js', 'Express.js', 'MongoDB', 'React.js', 'Redux', 'Socket.io', 'Redis', 'Docker'],
  },
];

export const EXPERIENCE = [
  {
    id: 'sotatek',
    company: 'SotaTek JSC',
    role: 'Software & AI Platform Engineer',
    period: '04/2026 - Present',
    current: true,
    projectId: 'sotaagents',
    projectLabel: 'SotaAgents architecture',
    link: 'https://sotaagents.ai/',
    summary:
      'Build and maintain SotaAgents, a multi-tenant AI platform for 10+ organizations, alongside NestJS/React systems for Japanese enterprise clients.',
    bullets: [
      'Built a multi-tenant MCP server for SotaAgents (10+ enterprise organizations) exposing Qdrant hybrid RAG and dynamic app tool catalogs.',
      'Implemented per-turn credit billing tracking model usage and RAG retrieval, with CSV exports for financial reconciliation.',
      'Secured third-party app backends using manifest permission grants, 60s HMAC-signed embed tickets, workspace RBAC, and cascading tenant deletion.',
      'Delivered NestJS and React/Next.js services on AWS and Docker for Japanese enterprise clients with OpenAPI contracts.',
    ],
    tech: [
      'NestJS (Fastify)',
      'MCP',
      'Qdrant',
      'Vercel AI SDK',
      'MongoDB',
      'PostgreSQL',
      'Redis',
      'BullMQ',
      'React.js',
      'Next.js',
      'Docker',
      'AWS',
    ],
  },
  {
    id: 'igbsoft',
    company: 'IGB Soft JSC',
    role: 'Backend Engineer',
    note: 'Project-based',
    period: '04/2025 - 04/2026',
    projectId: 'careerviet',
    projectLabel: 'CareerViet migration',
    link: 'https://careerviet.vn/',
    summary:
      'Led the migration of CareerViet from a PHP monolith to 12+ NestJS microservices behind Kong Gateway, cutting p95 search latency ~35% and DB read load ~40%.',
    bullets: [
      'Led the strangler-fig migration of CareerViet from a PHP monolith to 12+ NestJS microservices behind Kong Gateway (5M+ candidates, 25K+ employers).',
      'Implemented Kafka Saga workflows to keep data consistent across PostgreSQL, MongoDB, and Oracle PL/SQL under high write load.',
      'Migrated job search from Apache Solr to Elasticsearch with real-time sync, cutting p95 search latency by ~35%.',
      'Added Redis Cluster caching and Kong rate limiting, offloading ~40% of repetitive reads from primary databases.',
    ],
    tech: [
      'NestJS',
      'Microservices',
      'Kafka (Saga)',
      'Redis Cluster',
      'Elasticsearch',
      'PostgreSQL',
      'MongoDB',
      'Oracle PL/SQL',
      'Kong Gateway',
      'Docker',
    ],
  },
  {
    id: 'dath',
    company: 'DATH Solutions JSC',
    role: 'Full-Stack & Blockchain Engineer',
    note: 'Project-based',
    period: '07/2024 - 04/2025',
    projectId: 'acanet',
    projectLabel: 'Acanet platform',
    award: 'Runner-up, Movement Olympus Hackathon',
    awardLink:
      'https://movementlabs.notion.site/Olympus-Hackathon-Finalists-588d4533f53a4a32b0a67f7cb9846452',
    summary:
      'Owned backend and smart-contract delivery for Acanet (SocialFi & Telegram MiniApp) on BNB Chain and Aptos/Movement. Runner-up at Movement Olympus Hackathon.',
    bullets: [
      'Built the backend and Telegram MiniApp for Acanet (NestJS, Next.js, PostgreSQL, OpenSearch) with signed initData auth, quests, and referral tracking.',
      'Implemented idempotent Bull/Redis payout queues with anti-sybil checks and live WebSocket claim updates.',
      'Wrote and deployed Solidity (BNB Chain) and Move (Aptos/Movement) smart contracts with Merkle-proof reward claims to lower gas costs.',
    ],
    tech: ['NestJS', 'Next.js', 'Solidity', 'Move (Aptos)', 'PostgreSQL', 'OpenSearch', 'Bull / Redis', 'AWS', 'GitHub Actions'],
  },
  {
    id: 'bytesoft',
    company: 'Bytesoft Vietnam JSC',
    role: 'Backend Engineer',
    period: '06/2022 - 07/2024',
    projectId: 'boffice',
    projectLabel: 'BOffice & Bvote',
    summary:
      'Built enterprise ERP backends (BOffice) and a real-time shareholder voting platform (Bvote) with NestJS, Node.js, MySQL, MongoDB, Redis, and GitLab CI/CD.',
    bullets: [
      'Built backend modules for BOffice ERP (recruitment, attendance, document workflows) using NestJS, MySQL, Redis, and WebSockets.',
      'Developed Bvote, an online shareholder voting platform (Node.js, Express, MongoDB, React) with RBAC and live vote tallying via Socket.io + Redis.',
      'Maintained REST/GraphQL API docs and automated Linux deployments using Docker, Nginx, and GitLab CI/CD.',
    ],
    tech: ['NestJS', 'Node.js', 'MySQL', 'MongoDB', 'Redis', 'GraphQL', 'WebSockets', 'React.js', 'Docker', 'GitLab CI/CD'],
  },
];

export const AWARDS = [
  {
    id: 'olympus',
    title: 'Runner-up, Movement Olympus Hackathon',
    subtitle: 'Movement Labs (Global Web3 & Move Ecosystem)',
    year: '2024',
    href: 'https://movementlabs.notion.site/Olympus-Hackathon-Finalists-588d4533f53a4a32b0a67f7cb9846452',
  },
];
