export type Profile = {
  name: string;
  role: string;
  tagline: string;
  bio: string;
  availability: string;
  email: string;
  github: string;
  linkedin: string;
  resumeUrl: string;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  metrics: string[];
  liveUrl: string;
  githubUrl: string;
};

export type SkillCategory = {
  category: string;
  skills: string[];
};

export type ExperienceEntry = {
  id: string;
  role: string;
  company: string;
  dateRange: string;
  achievements: string[];
};

export type NavLink = {
  label: string;
  href: string;
};

export const profile: Profile = {
  name: "Alex Rivera",
  role: "Senior Full-Stack Engineer",
  tagline:
    "I build fast, accessible web products end-to-end — from Postgres schemas to pixel-perfect UI.",
  bio: "Senior full-stack engineer with 7+ years shipping production React, Next.js, and Node.js systems for high-growth startups. I care about performance budgets, clean data models, and interfaces that feel instant.",
  availability: "Open to opportunities",
  email: "alex.rivera@example.com",
  github: "https://github.com/alexrivera",
  linkedin: "https://linkedin.com/in/alexrivera",
  resumeUrl: "/resume.pdf",
};

export const navLinks: NavLink[] = [
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const projects: Project[] = [
  {
    id: "orbit",
    title: "Orbit — Realtime Ops Dashboard",
    description:
      "A multi-tenant operations dashboard streaming live metrics to on-call teams, replacing a legacy polling system prone to stale data.",
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "WebSockets"],
    metrics: [
      "40% faster time-to-detect incidents",
      "12k+ daily active users",
      "99.95% uptime over 12 months",
    ],
    liveUrl: "https://orbit.example.com",
    githubUrl: "https://github.com/alexrivera/orbit",
  },
  {
    id: "ledger",
    title: "Ledger — Expense Automation API",
    description:
      "A NestJS service that ingests receipts, extracts line items via OCR, and reconciles them against corporate card feeds automatically.",
    tags: ["NestJS", "PostgreSQL", "Prisma", "Docker", "Redis"],
    metrics: [
      "70% reduction in manual reconciliation time",
      "50k+ receipts processed monthly",
      "Sub-200ms p95 API latency",
    ],
    liveUrl: "https://ledger.example.com",
    githubUrl: "https://github.com/alexrivera/ledger",
  },
  {
    id: "driftboard",
    title: "Driftboard — Cross-Platform Habit Tracker",
    description:
      "A React Native + Expo app with offline-first sync, built for a 3-person startup that needed iOS and Android from one codebase.",
    tags: ["React Native", "Expo", "TypeScript", "Mobile"],
    metrics: [
      "4.8★ average rating across 2k+ reviews",
      "Offline-first sync with zero data-loss reports",
      "Shipped iOS + Android from a single codebase in 10 weeks",
    ],
    liveUrl: "https://driftboard.example.com",
    githubUrl: "https://github.com/alexrivera/driftboard",
  },
  {
    id: "fieldkit",
    title: "FieldKit — Design System & Component Library",
    description:
      "An internal design system and Storybook-documented component library adopted across five product teams.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Storybook"],
    metrics: [
      "5 product teams onboarded in one quarter",
      "30% reduction in new-feature UI review cycles",
      "120+ documented, accessible components",
    ],
    liveUrl: "https://fieldkit.example.com",
    githubUrl: "https://github.com/alexrivera/fieldkit",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    category: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "NestJS", "PostgreSQL", "Prisma", "Redis"],
  },
  {
    category: "Mobile / Cross-Platform",
    skills: ["React Native", "Expo", "iOS", "Android"],
  },
  {
    category: "DevOps & Tools",
    skills: ["Docker", "GitHub Actions", "Vercel", "AWS", "Terraform"],
  },
];

export const experience: ExperienceEntry[] = [
  {
    id: "nimbus",
    role: "Senior Full-Stack Engineer",
    company: "Nimbus Health",
    dateRange: "2023 — Present",
    achievements: [
      "Led migration from a legacy PHP monolith to a Next.js + NestJS architecture, cutting median page load from 3.1s to 900ms",
      "Designed the core Postgres schema and Prisma data layer now serving 200k+ monthly active patients",
      "Mentored 4 mid-level engineers through a structured pairing and code-review rotation",
    ],
  },
  {
    id: "brightpath",
    role: "Full-Stack Engineer",
    company: "Brightpath Labs",
    dateRange: "2020 — 2023",
    achievements: [
      "Built the company's first realtime notifications system (WebSockets + Redis pub/sub), reaching 99.9% delivery reliability",
      "Reduced CI pipeline time from 22 minutes to 7 minutes by parallelizing test suites and caching dependencies",
      "Shipped a self-serve billing dashboard that cut support tickets related to invoicing by 35%",
    ],
  },
  {
    id: "fieldnote",
    role: "Frontend Engineer",
    company: "Fieldnote",
    dateRange: "2018 — 2020",
    achievements: [
      "Rebuilt the marketing site and onboarding flow in React, improving signup conversion by 18%",
      "Introduced automated accessibility testing (axe-core) into CI, catching regressions before release",
      "Partnered with design to establish the company's first component library",
    ],
  },
];
