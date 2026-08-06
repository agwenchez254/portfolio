# Developer Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-page, dark-mode developer portfolio (Hero, Projects, Skills, Experience, Contact) using Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, and Framer Motion, deployable to Vercel with zero configuration.

**Architecture:** A single scrolling `/` route composes five section components, each pulling typed content from one centralized `lib/data.ts` module. A shared `<FadeIn>` primitive gives every section consistent scroll-reveal animation. The contact form validates client-side with hand-rolled validators and simulates submission — no backend, no env vars.

**Tech Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4 (CSS-first `@theme` config), Framer Motion, lucide-react, clsx + tailwind-merge, pnpm, Vitest + React Testing Library + jsdom for tests.

> **Note (2026-08-04):** `create-next-app@latest` scaffolds Next.js 16, not 15 as originally written. The human partner decided to accept Next.js 16 for this build rather than pin to 15 — all "Next.js 15" references below mean "whatever create-next-app@latest installed (Next 16)."

Full design spec: `docs/superpowers/specs/2026-08-03-developer-portfolio-design.md`

## Global Constraints

- Framework: Next.js 16, App Router only, React 19, TypeScript throughout — no `any`.
- Styling: Tailwind CSS v4, CSS-first config via `@theme` in `app/globals.css` — no `tailwind.config.ts`.
- Package manager: pnpm for every install/script command.
- Colors: background `#0b0f19`, accent `#38bdf8`, surface `#111827` — defined once as Tailwind theme tokens (`bg-background`, `text-accent`, `bg-surface`, etc.), never hardcoded as arbitrary hex values in components.
- Fonts: `Geist` (body) and `Geist Mono` (code-styled elements) via `next/font/google`.
- Content: every piece of copy (name, bio, projects, skills, experience) lives in `lib/data.ts` — components only import and render it, never hardcode copy inline.
- Site is a single scrolling page at `/` with anchor-link navigation (`#projects`, `#skills`, `#experience`, `#contact`) — no additional routes.
- Contact form is client-side only: local validation + simulated submit, no API route, no environment variables. A `mailto:` link is the real fallback.
- No skill percentage bars or numeric proficiency claims anywhere in the Skills section.
- Accessibility: semantic landmarks (`nav`, `main`, `section`, `footer`), visible focus rings via the accent color, full keyboard reachability, `aria-invalid`/`aria-describedby` on form errors.
- Responsive from 360px mobile through desktop.
- Every component/utility task includes a Vitest + React Testing Library test that must pass before the task is committed.

---

## Task 1: Project Scaffolding & Test Harness

**Files:**
- Create: entire Next.js project (scaffolded by `create-next-app`) at the repo root
- Create: `vitest.config.ts`
- Create: `vitest.setup.ts`
- Modify: `package.json` (add `test`/`test:watch` scripts)

**Interfaces:**
- Produces: a working `pnpm dev`, `pnpm build`, and `pnpm test` toolchain; the `@/*` import alias resolving to the repo root in both TypeScript and Vitest; global test mocks for `IntersectionObserver` and `window.matchMedia` that every later component test depends on.

The repo root already contains `.git` (with one commit) and `docs/superpowers/`. `create-next-app` refuses to scaffold into a non-empty directory reliably, so scaffold into a sibling temp folder and merge.

- [ ] **Step 1: Scaffold Next.js into a temporary sibling folder**

Run from the parent `Projects` directory:

```bash
cd "C:/Users/Administrator/Desktop/Projects"
pnpm dlx create-next-app@latest portfolio-landing-scaffold --typescript --tailwind --eslint --app --no-src-dir --import-alias "@/*" --use-pnpm --yes
```

- [ ] **Step 2: Remove the scaffold's own git repo, then merge files into the real project**

```bash
cd "C:/Users/Administrator/Desktop/Projects"
rm -rf portfolio-landing-scaffold/.git
cp -r portfolio-landing-scaffold/. portfolio-landing/
rm -rf portfolio-landing-scaffold
```

- [ ] **Step 3: Verify the scaffold builds**

```bash
cd "C:/Users/Administrator/Desktop/Projects/portfolio-landing"
pnpm build
```

Expected: build completes successfully (default Next.js starter page).

- [ ] **Step 4: Install runtime dependencies**

```bash
pnpm add framer-motion lucide-react clsx tailwind-merge
```

- [ ] **Step 5: Install test dependencies**

```bash
pnpm add -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

- [ ] **Step 6: Add Vitest config**

Create `vitest.config.ts`:

```ts
import path from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],
    globals: true,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "."),
    },
  },
});
```

- [ ] **Step 7: Add global test mocks**

Create `vitest.setup.ts`:

```ts
import "@testing-library/jest-dom/vitest";

class MockIntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

globalThis.IntersectionObserver = MockIntersectionObserver as unknown as typeof IntersectionObserver;

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }),
});
```

These mocks exist because Framer Motion's `whileInView` uses `IntersectionObserver` and `useReducedMotion` uses `window.matchMedia`, neither of which jsdom implements. Every later test that renders a `<FadeIn>`-wrapped component depends on this file.

- [ ] **Step 8: Add test scripts to `package.json`**

In the `"scripts"` block, add:

```json
"test": "vitest run",
"test:watch": "vitest"
```

- [ ] **Step 9: Commit**

```bash
git add -A
git commit -m "chore: scaffold Next.js project with Vitest test harness"
```

---

## Task 2: Design Tokens & Global Styles

**Files:**
- Modify: `app/globals.css`
- Modify: `app/layout.tsx`

**Interfaces:**
- Consumes: nothing from earlier tasks.
- Produces: Tailwind utilities `bg-background`, `text-background`, `bg-surface`, `text-accent`/`bg-accent`/`border-accent`/`outline-accent`, `font-sans`, `font-mono` — used by every component task from here on. Font CSS variables `--font-geist-sans` / `--font-geist-mono` applied on `<html>`.

- [ ] **Step 1: Replace the generated theme in `app/globals.css`**

```css
@import "tailwindcss";

@theme {
  --color-background: #0b0f19;
  --color-surface: #111827;
  --color-accent: #38bdf8;
  --font-sans: var(--font-geist-sans), "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-mono: var(--font-geist-mono), ui-monospace, "SFMono-Regular", monospace;
}

@layer base {
  body {
    @apply bg-background font-sans text-slate-100 antialiased;
  }

  :focus-visible {
    @apply outline-2 outline-offset-2 outline-accent;
  }
}
```

- [ ] **Step 2: Wire fonts and metadata in `app/layout.tsx`**

```tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Alex Rivera — Senior Full-Stack Engineer",
  description:
    "Portfolio of Alex Rivera, a Senior Full-Stack Engineer specializing in React, Next.js, TypeScript, and Node.js.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```

- [ ] **Step 3: Verify the build compiles the new theme**

```bash
pnpm build
```

Expected: build succeeds with no Tailwind/theme errors.

- [ ] **Step 4: Commit**

```bash
git add app/globals.css app/layout.tsx
git commit -m "feat: add dark theme tokens and font setup"
```

---

## Task 3: Utility Helper — `cn()`

**Files:**
- Create: `lib/utils.ts`
- Test: `lib/utils.test.ts`

**Interfaces:**
- Produces: `cn(...inputs: ClassValue[]): string` — used by every component that needs conditional/merged class names (Navbar in Task 8 is the first consumer).

- [ ] **Step 1: Write the failing test**

Create `lib/utils.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { cn } from "./utils";

describe("cn", () => {
  it("merges class names and resolves Tailwind conflicts", () => {
    expect(cn("px-2 py-1", "px-4")).toBe("py-1 px-4");
  });

  it("drops falsy values", () => {
    expect(cn("text-sm", false, undefined, "text-slate-100")).toBe("text-sm text-slate-100");
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

```bash
pnpm exec vitest run lib/utils.test.ts
```

Expected: FAIL — `lib/utils.ts` does not exist.

- [ ] **Step 3: Implement `cn()`**

Create `lib/utils.ts`:

```ts
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

- [ ] **Step 4: Run the test to verify it passes**

```bash
pnpm exec vitest run lib/utils.test.ts
```

Expected: PASS (2 tests).

- [ ] **Step 5: Commit**

```bash
git add lib/utils.ts lib/utils.test.ts
git commit -m "feat: add cn() class-merging utility"
```

---

## Task 4: Validation Helpers

**Files:**
- Create: `lib/validation.ts`
- Test: `lib/validation.test.ts`

**Interfaces:**
- Produces: `type ValidationResult = { valid: true } | { valid: false; message: string }`, `validateName(value: string): ValidationResult`, `validateEmail(value: string): ValidationResult`, `validateMessage(value: string): ValidationResult` — consumed by `ContactForm` in Task 13.

- [ ] **Step 1: Write the failing tests**

Create `lib/validation.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { validateEmail, validateMessage, validateName } from "./validation";

describe("validateName", () => {
  it("rejects an empty name", () => {
    expect(validateName("")).toEqual({ valid: false, message: "Name is required." });
  });

  it("rejects a name shorter than 2 characters", () => {
    expect(validateName("A")).toEqual({
      valid: false,
      message: "Name must be at least 2 characters.",
    });
  });

  it("accepts a valid name", () => {
    expect(validateName("Jamie Chen")).toEqual({ valid: true });
  });
});

describe("validateEmail", () => {
  it("rejects an empty email", () => {
    expect(validateEmail("")).toEqual({ valid: false, message: "Email is required." });
  });

  it("rejects a malformed email", () => {
    expect(validateEmail("not-an-email")).toEqual({
      valid: false,
      message: "Enter a valid email address.",
    });
  });

  it("accepts a valid email", () => {
    expect(validateEmail("jamie@example.com")).toEqual({ valid: true });
  });
});

describe("validateMessage", () => {
  it("rejects an empty message", () => {
    expect(validateMessage("")).toEqual({ valid: false, message: "Message is required." });
  });

  it("rejects a message shorter than 10 characters", () => {
    expect(validateMessage("too short")).toEqual({
      valid: false,
      message: "Message must be at least 10 characters.",
    });
  });

  it("accepts a valid message", () => {
    expect(validateMessage("I'd love to talk about a role on your team.")).toEqual({
      valid: true,
    });
  });
});
```

- [ ] **Step 2: Run the tests to verify they fail**

```bash
pnpm exec vitest run lib/validation.test.ts
```

Expected: FAIL — `lib/validation.ts` does not exist.

- [ ] **Step 3: Implement the validators**

Create `lib/validation.ts`:

```ts
export type ValidationResult = { valid: true } | { valid: false; message: string };

export function validateName(value: string): ValidationResult {
  const trimmed = value.trim();
  if (trimmed.length === 0) return { valid: false, message: "Name is required." };
  if (trimmed.length < 2) return { valid: false, message: "Name must be at least 2 characters." };
  return { valid: true };
}

export function validateEmail(value: string): ValidationResult {
  const trimmed = value.trim();
  if (trimmed.length === 0) return { valid: false, message: "Email is required." };
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(trimmed)) return { valid: false, message: "Enter a valid email address." };
  return { valid: true };
}

export function validateMessage(value: string): ValidationResult {
  const trimmed = value.trim();
  if (trimmed.length === 0) return { valid: false, message: "Message is required." };
  if (trimmed.length < 10) return { valid: false, message: "Message must be at least 10 characters." };
  return { valid: true };
}
```

- [ ] **Step 4: Run the tests to verify they pass**

```bash
pnpm exec vitest run lib/validation.test.ts
```

Expected: PASS (9 tests).

- [ ] **Step 5: Commit**

```bash
git add lib/validation.ts lib/validation.test.ts
git commit -m "feat: add contact form validation helpers"
```

---

## Task 5: Content Data Module

**Files:**
- Create: `lib/data.ts`
- Test: `lib/data.test.ts`

**Interfaces:**
- Produces types: `Profile`, `Project`, `SkillCategory`, `ExperienceEntry`, `NavLink`. Produces values: `profile: Profile`, `navLinks: NavLink[]`, `projects: Project[]`, `skillCategories: SkillCategory[]`, `experience: ExperienceEntry[]` — consumed by every section component from Task 8 onward.

- [ ] **Step 1: Write the failing test**

Create `lib/data.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { experience, navLinks, profile, projects, skillCategories } from "./data";

describe("content data", () => {
  it("defines a non-empty profile", () => {
    expect(profile.name.length).toBeGreaterThan(0);
    expect(profile.email).toContain("@");
    expect(profile.resumeUrl).toBe("/resume.pdf");
  });

  it("defines at least 3 projects with required fields", () => {
    expect(projects.length).toBeGreaterThanOrEqual(3);
    projects.forEach((project) => {
      expect(project.title.length).toBeGreaterThan(0);
      expect(project.tags.length).toBeGreaterThan(0);
      expect(project.metrics.length).toBeGreaterThan(0);
      expect(project.liveUrl).toMatch(/^https?:\/\//);
      expect(project.githubUrl).toMatch(/^https?:\/\//);
    });
  });

  it("defines exactly 4 skill categories matching the spec", () => {
    const categoryNames = skillCategories.map((category) => category.category);
    expect(categoryNames).toEqual([
      "Frontend",
      "Backend",
      "Mobile / Cross-Platform",
      "DevOps & Tools",
    ]);
  });

  it("defines at least one experience entry with achievements", () => {
    expect(experience.length).toBeGreaterThan(0);
    experience.forEach((entry) => {
      expect(entry.achievements.length).toBeGreaterThan(0);
    });
  });

  it("defines nav links pointing to in-page anchors", () => {
    navLinks.forEach((link) => {
      expect(link.href.startsWith("#")).toBe(true);
    });
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

```bash
pnpm exec vitest run lib/data.test.ts
```

Expected: FAIL — `lib/data.ts` does not exist.

- [ ] **Step 3: Implement the content module**

Create `lib/data.ts`:

```ts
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
```

- [ ] **Step 4: Run the test to verify it passes**

```bash
pnpm exec vitest run lib/data.test.ts
```

Expected: PASS (5 tests).

- [ ] **Step 5: Commit**

```bash
git add lib/data.ts lib/data.test.ts
git commit -m "feat: add centralized portfolio content data"
```

---

## Task 6: FadeIn Scroll-Reveal Primitive

**Files:**
- Create: `components/ui/FadeIn.tsx`
- Test: `components/ui/FadeIn.test.tsx`

**Interfaces:**
- Consumes: nothing from earlier tasks (uses `framer-motion` directly).
- Produces: `<FadeIn delay?: number; className?: string>{children}</FadeIn>` — a client component used by every section component (Tasks 9–14) to wrap scroll-revealed content.

- [ ] **Step 1: Write the failing test**

Create `components/ui/FadeIn.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FadeIn } from "./FadeIn";

describe("FadeIn", () => {
  it("renders its children", () => {
    render(
      <FadeIn>
        <p>Visible content</p>
      </FadeIn>
    );

    expect(screen.getByText("Visible content")).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

```bash
pnpm exec vitest run components/ui/FadeIn.test.tsx
```

Expected: FAIL — `components/ui/FadeIn.tsx` does not exist.

- [ ] **Step 3: Implement `FadeIn`**

Create `components/ui/FadeIn.tsx`:

```tsx
"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type FadeInProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

export function FadeIn({ children, delay = 0, className }: FadeInProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={shouldReduceMotion ? undefined : { opacity: 0, y: 24 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 4: Run the test to verify it passes**

```bash
pnpm exec vitest run components/ui/FadeIn.test.tsx
```

Expected: PASS (1 test).

- [ ] **Step 5: Commit**

```bash
git add components/ui/FadeIn.tsx components/ui/FadeIn.test.tsx
git commit -m "feat: add FadeIn scroll-reveal primitive"
```

---

## Task 7: Small UI Primitives — AvailabilityBadge & SectionHeading

**Files:**
- Create: `components/ui/AvailabilityBadge.tsx`
- Create: `components/ui/SectionHeading.tsx`
- Test: `components/ui/AvailabilityBadge.test.tsx`
- Test: `components/ui/SectionHeading.test.tsx`

**Interfaces:**
- Consumes: `cn()` from `lib/utils.ts` (Task 3) is not needed here — both components use static classes.
- Produces: `<AvailabilityBadge label: string />` — used by `Hero` (Task 9). `<SectionHeading eyebrow: string; title: string; description?: string />` — used by `Projects`, `Skills`, `Experience`, `Contact` (Tasks 10, 11, 12, 14).

- [ ] **Step 1: Write the failing tests**

Create `components/ui/AvailabilityBadge.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AvailabilityBadge } from "./AvailabilityBadge";

describe("AvailabilityBadge", () => {
  it("renders the provided label with a status role", () => {
    render(<AvailabilityBadge label="Open to opportunities" />);

    const badge = screen.getByRole("status");
    expect(badge).toHaveTextContent("Open to opportunities");
  });
});
```

Create `components/ui/SectionHeading.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SectionHeading } from "./SectionHeading";

describe("SectionHeading", () => {
  it("renders the eyebrow, title, and description", () => {
    render(
      <SectionHeading eyebrow="Featured Work" title="Projects" description="A selection of work." />
    );

    expect(screen.getByText("Featured Work")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Projects" })).toBeInTheDocument();
    expect(screen.getByText("A selection of work.")).toBeInTheDocument();
  });

  it("omits the description paragraph when none is provided", () => {
    render(<SectionHeading eyebrow="Toolbox" title="Skills" />);

    expect(screen.getByRole("heading", { name: "Skills" })).toBeInTheDocument();
    expect(screen.queryByText(/description/i)).not.toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the tests to verify they fail**

```bash
pnpm exec vitest run components/ui/AvailabilityBadge.test.tsx components/ui/SectionHeading.test.tsx
```

Expected: FAIL — neither component exists yet.

- [ ] **Step 3: Implement `AvailabilityBadge`**

Create `components/ui/AvailabilityBadge.tsx`:

```tsx
type AvailabilityBadgeProps = {
  label: string;
};

export function AvailabilityBadge({ label }: AvailabilityBadgeProps) {
  return (
    <span
      role="status"
      className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-surface/60 px-4 py-1.5 font-mono text-sm text-accent backdrop-blur"
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
      </span>
      {label}
      <span aria-hidden="true" className="animate-pulse">
        _
      </span>
    </span>
  );
}
```

- [ ] **Step 4: Implement `SectionHeading`**

Create `components/ui/SectionHeading.tsx`:

```tsx
type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="font-mono text-sm uppercase tracking-widest text-accent">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold text-slate-50 sm:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-base text-slate-400">{description}</p> : null}
    </div>
  );
}
```

- [ ] **Step 5: Run the tests to verify they pass**

```bash
pnpm exec vitest run components/ui/AvailabilityBadge.test.tsx components/ui/SectionHeading.test.tsx
```

Expected: PASS (3 tests).

- [ ] **Step 6: Commit**

```bash
git add components/ui/AvailabilityBadge.tsx components/ui/AvailabilityBadge.test.tsx components/ui/SectionHeading.tsx components/ui/SectionHeading.test.tsx
git commit -m "feat: add AvailabilityBadge and SectionHeading primitives"
```

---

## Task 8: Layout Shell — Navbar & Footer

**Files:**
- Create: `components/layout/Navbar.tsx`
- Create: `components/layout/Footer.tsx`
- Test: `components/layout/Navbar.test.tsx`
- Test: `components/layout/Footer.test.tsx`

**Interfaces:**
- Consumes: `cn()` from `lib/utils.ts` (Task 3), `navLinks`/`profile` from `lib/data.ts` (Task 5).
- Produces: `<Navbar />` and `<Footer />` — used by `app/page.tsx` (Task 15).

- [ ] **Step 1: Write the failing tests**

Create `components/layout/Navbar.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Navbar } from "./Navbar";
import { navLinks } from "@/lib/data";

describe("Navbar", () => {
  it("renders every nav link from content data", () => {
    render(<Navbar />);

    navLinks.forEach((link) => {
      expect(screen.getAllByRole("link", { name: link.label }).length).toBeGreaterThan(0);
    });
  });

  it("toggles the mobile menu when the menu button is clicked", async () => {
    const user = userEvent.setup();
    render(<Navbar />);

    const toggle = screen.getByRole("button", { name: /open menu/i });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    await user.click(toggle);

    expect(screen.getByRole("button", { name: /close menu/i })).toHaveAttribute(
      "aria-expanded",
      "true"
    );
  });
});
```

Create `components/layout/Footer.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Footer } from "./Footer";
import { profile } from "@/lib/data";

describe("Footer", () => {
  it("renders the profile name and social links", () => {
    render(<Footer />);

    expect(screen.getByText(new RegExp(profile.name))).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", profile.github);
    expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
      "href",
      profile.linkedin
    );
    expect(screen.getByRole("link", { name: "Email" })).toHaveAttribute(
      "href",
      `mailto:${profile.email}`
    );
  });
});
```

- [ ] **Step 2: Run the tests to verify they fail**

```bash
pnpm exec vitest run components/layout/Navbar.test.tsx components/layout/Footer.test.tsx
```

Expected: FAIL — neither component exists yet.

- [ ] **Step 3: Implement `Navbar`**

Create `components/layout/Navbar.tsx`:

```tsx
"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { navLinks } from "@/lib/data";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-background/70 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4" aria-label="Primary">
        <a href="#top" className="font-mono text-sm font-semibold text-slate-100">
          alex<span className="text-accent">.</span>dev
        </a>

        <ul className="hidden items-center gap-8 sm:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-sm text-slate-300 transition-colors hover:text-accent">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-slate-300 hover:text-accent sm:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={cn(
          "overflow-hidden border-b border-white/5 bg-background/95 backdrop-blur transition-[max-height] duration-300 sm:hidden",
          isOpen ? "max-h-64" : "max-h-0"
        )}
      >
        <ul className="flex flex-col gap-1 px-6 py-4">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="block py-2 text-sm text-slate-300 hover:text-accent"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
```

- [ ] **Step 4: Implement `Footer`**

Create `components/layout/Footer.tsx`:

```tsx
import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="text-sm text-slate-500">
          © {year} {profile.name}. Built with Next.js and Tailwind CSS.
        </p>
        <div className="flex items-center gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-slate-400 hover:text-accent"
          >
            <Github size={18} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-slate-400 hover:text-accent"
          >
            <Linkedin size={18} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="text-slate-400 hover:text-accent">
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 5: Run the tests to verify they pass**

```bash
pnpm exec vitest run components/layout/Navbar.test.tsx components/layout/Footer.test.tsx
```

Expected: PASS (3 tests).

- [ ] **Step 6: Commit**

```bash
git add components/layout/Navbar.tsx components/layout/Navbar.test.tsx components/layout/Footer.tsx components/layout/Footer.test.tsx
git commit -m "feat: add Navbar and Footer layout components"
```

---

## Task 9: Hero Section

**Files:**
- Create: `components/sections/Hero.tsx`
- Test: `components/sections/Hero.test.tsx`

**Interfaces:**
- Consumes: `profile` from `lib/data.ts` (Task 5), `<AvailabilityBadge>` (Task 7), `<FadeIn>` (Task 6).
- Produces: `<Hero />` — used by `app/page.tsx` (Task 15).

- [ ] **Step 1: Write the failing test**

Create `components/sections/Hero.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Hero } from "./Hero";
import { profile } from "@/lib/data";

describe("Hero", () => {
  it("renders the tagline, bio, and primary CTAs", () => {
    render(<Hero />);

    expect(screen.getByRole("heading", { name: profile.tagline })).toBeInTheDocument();
    expect(screen.getByText(profile.bio)).toBeInTheDocument();

    const viewWork = screen.getByRole("link", { name: "View Work" });
    expect(viewWork).toHaveAttribute("href", "#projects");

    const resume = screen.getByRole("link", { name: "Download Resume" });
    expect(resume).toHaveAttribute("href", profile.resumeUrl);
    expect(resume).toHaveAttribute("download");
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

```bash
pnpm exec vitest run components/sections/Hero.test.tsx
```

Expected: FAIL — `components/sections/Hero.tsx` does not exist.

- [ ] **Step 3: Implement `Hero`**

Create `components/sections/Hero.tsx`:

```tsx
import { Github, Linkedin, Mail } from "lucide-react";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { FadeIn } from "@/components/ui/FadeIn";
import { profile } from "@/lib/data";

export function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_60%)]"
      />

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <FadeIn>
          <AvailabilityBadge label={profile.availability} />
        </FadeIn>

        <FadeIn delay={0.1}>
          <h1 className="mt-8 text-4xl font-semibold tracking-tight text-slate-50 sm:text-6xl">
            {profile.tagline}
          </h1>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">{profile.bio}</p>
        </FadeIn>

        <FadeIn delay={0.3}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#projects"
              className="rounded-md bg-accent px-6 py-3 text-sm font-semibold text-background transition-transform hover:scale-105"
            >
              View Work
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="rounded-md border border-white/10 bg-surface/60 px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur transition-colors hover:border-accent/50"
            >
              Download Resume
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={0.4}>
          <div className="mt-8 flex items-center justify-center gap-6">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-slate-400 hover:text-accent">
              <Github size={20} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-slate-400 hover:text-accent">
              <Linkedin size={20} />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="text-slate-400 hover:text-accent">
              <Mail size={20} />
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Run the test to verify it passes**

```bash
pnpm exec vitest run components/sections/Hero.test.tsx
```

Expected: PASS (1 test).

- [ ] **Step 5: Commit**

```bash
git add components/sections/Hero.tsx components/sections/Hero.test.tsx
git commit -m "feat: add Hero section"
```

---

## Task 10: ProjectCard & Projects Section

**Files:**
- Create: `components/ui/ProjectCard.tsx`
- Create: `components/sections/Projects.tsx`
- Test: `components/ui/ProjectCard.test.tsx`
- Test: `components/sections/Projects.test.tsx`

**Interfaces:**
- Consumes: `type Project` and `projects` from `lib/data.ts` (Task 5), `<FadeIn>` (Task 6), `<SectionHeading>` (Task 7).
- Produces: `<ProjectCard project: Project />`, `<Projects />` — used by `app/page.tsx` (Task 15).

- [ ] **Step 1: Write the failing tests**

Create `components/ui/ProjectCard.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectCard } from "./ProjectCard";
import type { Project } from "@/lib/data";

const project: Project = {
  id: "test-project",
  title: "Test Project",
  description: "A project used only for testing.",
  tags: ["Next.js", "TypeScript"],
  metrics: ["100% test coverage on this fixture"],
  liveUrl: "https://example.com/live",
  githubUrl: "https://example.com/code",
};

describe("ProjectCard", () => {
  it("renders title, tags, metrics, and links", () => {
    render(<ProjectCard project={project} />);

    expect(screen.getByRole("heading", { name: "Test Project" })).toBeInTheDocument();
    expect(screen.getByText("Next.js")).toBeInTheDocument();
    expect(screen.getByText("TypeScript")).toBeInTheDocument();
    expect(screen.getByText("100% test coverage on this fixture")).toBeInTheDocument();

    const liveLink = screen.getByRole("link", { name: /Live Demo/i });
    expect(liveLink).toHaveAttribute("href", project.liveUrl);
    expect(liveLink).toHaveAttribute("target", "_blank");

    const codeLink = screen.getByRole("link", { name: /Code/i });
    expect(codeLink).toHaveAttribute("href", project.githubUrl);
  });
});
```

Create `components/sections/Projects.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Projects } from "./Projects";
import { projects } from "@/lib/data";

describe("Projects section", () => {
  it("renders one card per project in the content data", () => {
    render(<Projects />);

    projects.forEach((project) => {
      expect(screen.getByRole("heading", { name: project.title })).toBeInTheDocument();
    });
  });
});
```

- [ ] **Step 2: Run the tests to verify they fail**

```bash
pnpm exec vitest run components/ui/ProjectCard.test.tsx components/sections/Projects.test.tsx
```

Expected: FAIL — neither component exists yet.

- [ ] **Step 3: Implement `ProjectCard`**

Create `components/ui/ProjectCard.tsx`:

```tsx
import { ExternalLink, Github } from "lucide-react";
import type { Project } from "@/lib/data";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-white/5 bg-surface/60 p-6 backdrop-blur transition-colors hover:border-accent/40">
      <h3 className="text-lg font-semibold text-slate-50">{project.title}</h3>
      <p className="mt-2 text-sm text-slate-400">{project.description}</p>

      <ul className="mt-4 flex flex-wrap gap-2" aria-label={`Technologies used in ${project.title}`}>
        {project.tags.map((tag) => (
          <li key={tag} className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1 font-mono text-xs text-accent">
            {tag}
          </li>
        ))}
      </ul>

      <ul className="mt-4 space-y-1 text-sm text-slate-300">
        {project.metrics.map((metric) => (
          <li key={metric} className="flex gap-2">
            <span aria-hidden="true" className="text-accent">
              ▹
            </span>
            {metric}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex gap-4 pt-2 text-sm font-medium">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-accent hover:underline"
        >
          Live Demo <ExternalLink size={14} />
        </a>
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-slate-300 hover:text-accent"
        >
          Code <Github size={14} />
        </a>
      </div>
    </article>
  );
}
```

- [ ] **Step 4: Implement `Projects` section**

Create `components/sections/Projects.tsx`:

```tsx
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projects } from "@/lib/data";

export function Projects() {
  return (
    <section id="projects" aria-label="Featured projects" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <FadeIn>
          <SectionHeading
            eyebrow="Featured Work"
            title="Projects that shipped and mattered"
            description="A selection of production systems I designed, built, and maintained."
          />
        </FadeIn>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <FadeIn key={project.id} delay={index * 0.05}>
              <ProjectCard project={project} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 5: Run the tests to verify they pass**

```bash
pnpm exec vitest run components/ui/ProjectCard.test.tsx components/sections/Projects.test.tsx
```

Expected: PASS (2 tests).

- [ ] **Step 6: Commit**

```bash
git add components/ui/ProjectCard.tsx components/ui/ProjectCard.test.tsx components/sections/Projects.tsx components/sections/Projects.test.tsx
git commit -m "feat: add ProjectCard and Projects section"
```

---

## Task 11: Skills Section

**Files:**
- Create: `components/sections/Skills.tsx`
- Test: `components/sections/Skills.test.tsx`

**Interfaces:**
- Consumes: `skillCategories` from `lib/data.ts` (Task 5), `<FadeIn>` (Task 6), `<SectionHeading>` (Task 7).
- Produces: `<Skills />` — used by `app/page.tsx` (Task 15).

- [ ] **Step 1: Write the failing test**

Create `components/sections/Skills.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Skills } from "./Skills";
import { skillCategories } from "@/lib/data";

describe("Skills section", () => {
  it("renders every category and every skill from the content data", () => {
    render(<Skills />);

    skillCategories.forEach((category) => {
      expect(screen.getByText(category.category)).toBeInTheDocument();
      category.skills.forEach((skill) => {
        expect(screen.getAllByText(skill).length).toBeGreaterThan(0);
      });
    });
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

```bash
pnpm exec vitest run components/sections/Skills.test.tsx
```

Expected: FAIL — `components/sections/Skills.tsx` does not exist.

- [ ] **Step 3: Implement `Skills`**

Create `components/sections/Skills.tsx`:

```tsx
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillCategories } from "@/lib/data";

export function Skills() {
  return (
    <section id="skills" aria-label="Technical skills" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <FadeIn>
          <SectionHeading
            eyebrow="Toolbox"
            title="Tech stack & skills"
            description="Tools I reach for daily, organized by where they sit in the stack."
          />
        </FadeIn>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category, index) => (
            <FadeIn key={category.category} delay={index * 0.05}>
              <div className="h-full rounded-2xl border border-white/5 bg-surface/60 p-6 backdrop-blur">
                <h3 className="font-mono text-sm uppercase tracking-widest text-accent">
                  {category.category}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li key={skill} className="rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-200">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Run the test to verify it passes**

```bash
pnpm exec vitest run components/sections/Skills.test.tsx
```

Expected: PASS (1 test).

- [ ] **Step 5: Commit**

```bash
git add components/sections/Skills.tsx components/sections/Skills.test.tsx
git commit -m "feat: add Skills section"
```

---

## Task 12: Experience Section

**Files:**
- Create: `components/sections/Experience.tsx`
- Test: `components/sections/Experience.test.tsx`

**Interfaces:**
- Consumes: `experience` from `lib/data.ts` (Task 5), `<FadeIn>` (Task 6), `<SectionHeading>` (Task 7).
- Produces: `<Experience />` — used by `app/page.tsx` (Task 15).

- [ ] **Step 1: Write the failing test**

Create `components/sections/Experience.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Experience } from "./Experience";
import { experience } from "@/lib/data";

describe("Experience section", () => {
  it("renders every role, company, and achievement", () => {
    render(<Experience />);

    experience.forEach((entry) => {
      expect(
        screen.getByRole("heading", { name: `${entry.role} · ${entry.company}` })
      ).toBeInTheDocument();
      entry.achievements.forEach((achievement) => {
        expect(screen.getByText(achievement)).toBeInTheDocument();
      });
    });
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

```bash
pnpm exec vitest run components/sections/Experience.test.tsx
```

Expected: FAIL — `components/sections/Experience.tsx` does not exist.

- [ ] **Step 3: Implement `Experience`**

Create `components/sections/Experience.tsx`:

```tsx
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" aria-label="Work experience" className="py-24">
      <div className="mx-auto max-w-4xl px-6">
        <FadeIn>
          <SectionHeading
            eyebrow="Career"
            title="Experience & impact"
            description="Roles where I owned outcomes, not just tickets."
          />
        </FadeIn>

        <ol className="mt-12 space-y-10 border-l border-white/10 pl-8">
          {experience.map((entry, index) => (
            <FadeIn key={entry.id} delay={index * 0.05}>
              <li className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[2.35rem] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-background"
                />
                <p className="font-mono text-xs uppercase tracking-widest text-accent">{entry.dateRange}</p>
                <h3 className="mt-1 text-lg font-semibold text-slate-50">
                  {entry.role} · {entry.company}
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-400">
                  {entry.achievements.map((achievement) => (
                    <li key={achievement} className="flex gap-2">
                      <span aria-hidden="true" className="text-accent">
                        ▹
                      </span>
                      {achievement}
                    </li>
                  ))}
                </ul>
              </li>
            </FadeIn>
          ))}
        </ol>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Run the test to verify it passes**

```bash
pnpm exec vitest run components/sections/Experience.test.tsx
```

Expected: PASS (1 test).

- [ ] **Step 5: Commit**

```bash
git add components/sections/Experience.tsx components/sections/Experience.test.tsx
git commit -m "feat: add Experience timeline section"
```

---

## Task 13: ContactForm Component

**Files:**
- Create: `components/contact/ContactForm.tsx`
- Test: `components/contact/ContactForm.test.tsx`

**Interfaces:**
- Consumes: `validateName`, `validateEmail`, `validateMessage` from `lib/validation.ts` (Task 4).
- Produces: `<ContactForm />` — used by `Contact` section (Task 14).

- [ ] **Step 1: Write the failing tests**

Create `components/contact/ContactForm.test.tsx`:

```tsx
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ContactForm } from "./ContactForm";

describe("ContactForm", () => {
  it("shows a validation error when the email field is blurred with invalid input", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    const emailInput = screen.getByLabelText("Email");
    await user.type(emailInput, "not-an-email");
    await user.tab();

    expect(screen.getByText("Enter a valid email address.")).toBeInTheDocument();
  });

  it("does not submit when fields are invalid", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.click(screen.getByRole("button", { name: "Send Message" }));

    expect(screen.getByText("Name is required.")).toBeInTheDocument();
    expect(screen.queryByText("Message sent.")).not.toBeInTheDocument();
  });

  it("shows a success state after submitting valid input", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.type(screen.getByLabelText("Name"), "Jamie Chen");
    await user.type(screen.getByLabelText("Email"), "jamie@example.com");
    await user.type(
      screen.getByLabelText("Message"),
      "I'd love to talk about a senior engineering role."
    );

    await user.click(screen.getByRole("button", { name: "Send Message" }));

    expect(screen.getByRole("button", { name: "Sending…" })).toBeDisabled();

    await waitFor(() => expect(screen.getByText("Message sent.")).toBeInTheDocument());
  });
});
```

- [ ] **Step 2: Run the tests to verify they fail**

```bash
pnpm exec vitest run components/contact/ContactForm.test.tsx
```

Expected: FAIL — `components/contact/ContactForm.tsx` does not exist.

- [ ] **Step 3: Implement `ContactForm`**

Create `components/contact/ContactForm.tsx`:

```tsx
"use client";

import { useState, type FormEvent } from "react";
import { validateEmail, validateMessage, validateName } from "@/lib/validation";

type FieldName = "name" | "email" | "message";

type FormState = {
  name: string;
  email: string;
  message: string;
};

type FormErrors = Partial<Record<FieldName, string>>;

const initialState: FormState = { name: "", email: "", message: "" };

const validators: Record<FieldName, (value: string) => { valid: boolean; message?: string }> = {
  name: validateName,
  email: validateEmail,
  message: validateMessage,
};

export function ContactForm() {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  function validateField(field: FieldName, value: string) {
    const result = validators[field](value);
    setErrors((prev) => ({ ...prev, [field]: result.valid ? undefined : result.message }));
    return result.valid;
  }

  function handleBlur(field: FieldName) {
    validateField(field, values[field]);
  }

  function handleChange(field: FieldName, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const fields: FieldName[] = ["name", "email", "message"];
    const results = fields.map((field) => validateField(field, values[field]));
    const isValid = results.every(Boolean);
    if (!isValid) return;

    setStatus("submitting");
    await new Promise((resolve) => setTimeout(resolve, 800));
    setStatus("success");
    setValues(initialState);
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-2xl border border-accent/30 bg-surface/60 p-8 text-center">
        <p className="text-lg font-semibold text-slate-50">Message sent.</p>
        <p className="mt-2 text-sm text-slate-400">Thanks for reaching out — I&apos;ll get back to you soon.</p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-slate-300">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          value={values.name}
          onChange={(event) => handleChange("name", event.target.value)}
          onBlur={() => handleBlur("name")}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          className="mt-2 w-full rounded-md border border-white/10 bg-surface/60 px-4 py-2.5 text-slate-100 outline-none focus-visible:border-accent"
        />
        {errors.name ? (
          <p id="name-error" className="mt-1.5 text-sm text-red-400">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-slate-300">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={values.email}
          onChange={(event) => handleChange("email", event.target.value)}
          onBlur={() => handleBlur("email")}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          className="mt-2 w-full rounded-md border border-white/10 bg-surface/60 px-4 py-2.5 text-slate-100 outline-none focus-visible:border-accent"
        />
        {errors.email ? (
          <p id="email-error" className="mt-1.5 text-sm text-red-400">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-slate-300">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          onChange={(event) => handleChange("message", event.target.value)}
          onBlur={() => handleBlur("message")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className="mt-2 w-full rounded-md border border-white/10 bg-surface/60 px-4 py-2.5 text-slate-100 outline-none focus-visible:border-accent"
        />
        {errors.message ? (
          <p id="message-error" className="mt-1.5 text-sm text-red-400">
            {errors.message}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-md bg-accent px-6 py-3 text-sm font-semibold text-background transition-opacity hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
```

- [ ] **Step 4: Run the tests to verify they pass**

```bash
pnpm exec vitest run components/contact/ContactForm.test.tsx
```

Expected: PASS (3 tests).

- [ ] **Step 5: Commit**

```bash
git add components/contact/ContactForm.tsx components/contact/ContactForm.test.tsx
git commit -m "feat: add ContactForm with client-side validation"
```

---

## Task 14: Contact Section

**Files:**
- Create: `components/sections/Contact.tsx`
- Test: `components/sections/Contact.test.tsx`

**Interfaces:**
- Consumes: `profile` from `lib/data.ts` (Task 5), `<FadeIn>` (Task 6), `<SectionHeading>` (Task 7), `<ContactForm>` (Task 13).
- Produces: `<Contact />` — used by `app/page.tsx` (Task 15).

- [ ] **Step 1: Write the failing test**

Create `components/sections/Contact.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Contact } from "./Contact";
import { profile } from "@/lib/data";

describe("Contact section", () => {
  it("renders the mailto fallback and social links", () => {
    render(<Contact />);

    expect(screen.getByText(profile.email)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", profile.github);
    expect(screen.getByLabelText("Name")).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

```bash
pnpm exec vitest run components/sections/Contact.test.tsx
```

Expected: FAIL — `components/sections/Contact.tsx` does not exist.

- [ ] **Step 3: Implement `Contact`**

Create `components/sections/Contact.tsx`:

```tsx
import { Github, Linkedin, Mail } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/contact/ContactForm";
import { profile } from "@/lib/data";

export function Contact() {
  return (
    <section id="contact" aria-label="Contact" className="py-24">
      <div className="mx-auto max-w-2xl px-6">
        <FadeIn>
          <SectionHeading
            eyebrow="Get In Touch"
            title="Let's build something"
            description="Have a role, project, or idea in mind? Send a message or reach out directly."
          />
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="mt-12 rounded-2xl border border-white/5 bg-surface/40 p-8 backdrop-blur">
            <ContactForm />
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="mt-8 flex flex-col items-center gap-4 text-center">
            <a href={`mailto:${profile.email}`} className="text-sm text-slate-400 hover:text-accent">
              or email me directly at <span className="text-accent">{profile.email}</span>
            </a>
            <div className="flex items-center gap-6">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-slate-400 hover:text-accent">
                <Github size={20} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-slate-400 hover:text-accent">
                <Linkedin size={20} />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email" className="text-slate-400 hover:text-accent">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Run the test to verify it passes**

```bash
pnpm exec vitest run components/sections/Contact.test.tsx
```

Expected: PASS (1 test).

- [ ] **Step 5: Commit**

```bash
git add components/sections/Contact.tsx components/sections/Contact.test.tsx
git commit -m "feat: add Contact section"
```

---

## Task 15: Home Page Composition

**Files:**
- Modify: `app/page.tsx`
- Test: `app/page.test.tsx`

**Interfaces:**
- Consumes: `<Navbar>`, `<Footer>` (Task 8), `<Hero>` (Task 9), `<Projects>` (Task 10), `<Skills>` (Task 11), `<Experience>` (Task 12), `<Contact>` (Task 14).
- Produces: the default-exported `Home` page component rendered at `/`.

- [ ] **Step 1: Write the failing test**

Create `app/page.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("Home page", () => {
  it("renders the primary landmarks and every section heading", () => {
    render(<Home />);

    expect(screen.getByRole("navigation", { name: "Primary" })).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();

    expect(screen.getByRole("heading", { name: "Projects that shipped and mattered" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Tech stack & skills" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Experience & impact" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Let's build something" })).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

```bash
pnpm exec vitest run app/page.test.tsx
```

Expected: FAIL — `app/page.tsx` still renders the default Next.js starter content.

- [ ] **Step 3: Replace `app/page.tsx`**

```tsx
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
```

- [ ] **Step 4: Run the test to verify it passes**

```bash
pnpm exec vitest run app/page.test.tsx
```

Expected: PASS (1 test).

- [ ] **Step 5: Manually verify in the browser**

```bash
pnpm dev
```

Open http://localhost:3000 and confirm: dark background, sticky navbar, hero renders with availability badge and both CTAs, all five sections appear in order, clicking a nav link smooth-scrolls to its section, resizing to a narrow (~375px) viewport collapses the navbar into the mobile menu. Stop the dev server (Ctrl+C) when done.

- [ ] **Step 6: Commit**

```bash
git add app/page.tsx app/page.test.tsx
git commit -m "feat: compose home page from all sections"
```

---

## Task 16: Public Assets — Resume Placeholder

**Files:**
- Create: `public/resume.pdf`

**Interfaces:**
- Consumes: `profile.resumeUrl` (`/resume.pdf`) from Task 5, referenced by the Hero's "Download Resume" link (Task 9).

- [ ] **Step 1: Create a valid placeholder PDF**

Create `public/resume.pdf` with this exact content:

```
%PDF-1.4
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Kids [3 0 R] /Count 1 >>
endobj
3 0 obj
<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>
endobj
4 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>
endobj
5 0 obj
<< /Length 78 >>
stream
BT /F1 18 Tf 72 720 Td (Alex Rivera - Resume Placeholder. Replace this file.) Tj ET
endstream
endobj
xref
0 6
0000000000 65535 f 
trailer
<< /Size 6 /Root 1 0 R >>
startxref
0
%%EOF
```

- [ ] **Step 2: Verify the download link works**

```bash
pnpm dev
```

Open http://localhost:3000, click "Download Resume" in the Hero, and confirm a file named `resume.pdf` downloads. Stop the dev server when done.

- [ ] **Step 3: Commit**

```bash
git add public/resume.pdf
git commit -m "chore: add placeholder resume PDF"
```

---

## Task 17: Final Verification & README

**Files:**
- Create: `README.md`

**Interfaces:**
- Consumes: nothing new — this task verifies the full app built across Tasks 1–16.

- [ ] **Step 1: Run the full test suite**

```bash
pnpm test
```

Expected: all test files pass.

- [ ] **Step 2: Run the type checker**

```bash
pnpm exec tsc --noEmit
```

Expected: no type errors.

- [ ] **Step 3: Run the linter**

```bash
pnpm lint
```

Expected: no errors.

- [ ] **Step 4: Run a production build**

```bash
pnpm build
```

Expected: build succeeds.

- [ ] **Step 5: Manual accessibility and responsive pass**

```bash
pnpm dev
```

Open http://localhost:3000 and verify: Tab through the entire page using only the keyboard (nav links → hero CTAs → social links → project links → contact form fields → submit button → footer links) confirming every focusable element shows a visible accent-colored focus ring in a logical order; resize the viewport down to 360px and confirm no horizontal scrollbar and the mobile nav menu works; submit the contact form with an invalid email and confirm the inline error appears, then submit valid data and confirm the "Message sent." success state appears. Stop the dev server when done.

- [ ] **Step 6: Write `README.md`**

```md
# Portfolio

Personal developer portfolio built with Next.js 16, TypeScript, Tailwind CSS v4, and Framer Motion.

## Setup

\`\`\`bash
pnpm install
\`\`\`

## Local development

\`\`\`bash
pnpm dev
\`\`\`

Open http://localhost:3000.

## Testing

\`\`\`bash
pnpm test
\`\`\`

## Customizing content

All copy (name, bio, projects, skills, experience) lives in \`lib/data.ts\`. Replace the placeholder values there — no other files need to change. Replace \`public/resume.pdf\` with your real résumé.

## Deploying to Vercel

1. Push this repository to GitHub.
2. Go to https://vercel.com/new and import the repository.
3. Vercel auto-detects Next.js — no environment variables or build configuration needed.
4. Click Deploy.

Alternatively, from the CLI:

\`\`\`bash
pnpm dlx vercel
\`\`\`
```

- [ ] **Step 7: Commit**

```bash
git add README.md
git commit -m "docs: add setup, testing, and deployment instructions"
```
