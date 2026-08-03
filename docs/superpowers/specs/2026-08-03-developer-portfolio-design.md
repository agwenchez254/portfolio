# Developer Portfolio — Design Spec

## Purpose

A single-page developer portfolio site for a Senior Full-Stack/Frontend Engineer, targeting tech recruiters, engineering managers, and potential clients/collaborators. Dark-mode-first, sleek, developer-focused aesthetic.

## Stack

- Next.js 15 (App Router), React 19, TypeScript
- Tailwind CSS v4 (CSS-first config via `@theme` in `globals.css`, no `tailwind.config.ts`)
- Framer Motion (scroll-driven entry animations)
- lucide-react (icons)
- clsx + tailwind-merge (`cn()` helper)
- pnpm as package manager
- Deployed to Vercel

## Content

Placeholder content is used for all copy (name, bio, projects, skills, experience) — realistic and structured so it can be swapped out later without touching component logic. All content lives in one typed file (`lib/data.ts`) rather than scattered across components.

## Site Structure

Single scrolling page (`/`) with all sections rendered in `app/page.tsx`. Sticky navbar with anchor links that smooth-scroll to each section. No multi-route/blog structure — YAGNI'd for this scope.

## File Structure

```
portfolio-landing/
├── app/
│   ├── layout.tsx          # root layout, fonts, metadata
│   ├── page.tsx            # composes all sections
│   └── globals.css         # Tailwind v4 @theme, design tokens
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # sticky, glassmorphic, anchor links, mobile menu
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   ├── Experience.tsx
│   │   └── Contact.tsx
│   ├── ui/
│   │   ├── ProjectCard.tsx
│   │   ├── AvailabilityBadge.tsx   # terminal-style blinking cursor badge
│   │   ├── SectionHeading.tsx
│   │   └── FadeIn.tsx              # reusable Framer Motion scroll-reveal wrapper
│   └── contact/
│       └── ContactForm.tsx         # client component, local validation state
├── lib/
│   ├── data.ts             # all placeholder content: profile, projects, skills, experience
│   ├── utils.ts            # cn() helper (clsx + tailwind-merge)
│   └── validation.ts       # small hand-rolled validators
└── public/
    └── resume.pdf          # placeholder stub, replace with real CV
```

## Key Decisions

- **Centralized content module** (`lib/data.ts`): every section imports typed content from one place. Editing real content later is a find-and-replace in one file.
- **Tailwind v4 CSS-first config**: theme tokens (background `#0b0f19`, accent color, fonts) defined via `@theme` in `globals.css`.
- **One reusable `<FadeIn>` motion primitive**: wraps Framer Motion's `whileInView`, used consistently across all sections instead of ad-hoc animation props per component. Respects `prefers-reduced-motion`.
- **Contact form**: client component using `useState` + hand-rolled validators in `lib/validation.ts` (no react-hook-form/zod — three fields doesn't justify the dependency). Inline errors on blur/submit, simulated async submit with loading/success UI states, no backend API route or env vars required. Direct `mailto:` link provided as a real fallback.

## Design System

- **Colors**: background `#0b0f19`, glass surfaces `#111827`/`#1a1f2e` with `backdrop-blur`, single accent color (electric blue/cyan, e.g. `#38bdf8`) used sparingly for links, CTAs, and badges.
- **Typography**: `Geist` (via `next/font/google`, falling back to `Inter`) for body text; `Geist Mono` for code-styled elements (tech tags, terminal badge).
- **Motion**: fade-up on scroll-into-view for headings and cards, staggered reveal for grids (Projects, Skills). Reduced-motion respected.

## Section Behaviors

### Hero
Strong value-proposition headline + subtext. "View Work" CTA (scrolls to Projects) and "Resume" button (downloads `resume.pdf`). GitHub/LinkedIn/Email icon links. Terminal-style `<AvailabilityBadge>` with blinking cursor reading "Open to opportunities". Subtle radial gradient background via CSS only (no extra JS/canvas).

### Projects
Responsive grid (1 col mobile / 2 col tablet / 3 col desktop). Each `ProjectCard`: title, description, tech-stack tags as pills, 2–3 metric callouts (e.g. "40% faster load"), Live Demo + GitHub links opening in new tabs.

### Skills
Categorized columns — Frontend, Backend, Mobile/Cross-Platform, DevOps & Tools — each rendered as icon + label chips. No percentage bars or numeric proficiency claims.

### Experience
Vertical timeline (left border + dot markers). Each entry: role, company, date range, 2–4 bullets focused on metrics and technical problem-solving.

### Contact
Name/Email/Message form with inline validation (on blur and on submit), loading + success states on submit, `mailto:` fallback link, and social icons.

## Accessibility & Responsiveness

- Semantic landmarks: `nav`, `main`, `section` (with headings/`aria-label`), `footer`.
- Visible, accent-colored focus rings on all interactive elements.
- Full keyboard navigability in logical tab order.
- Form inputs labeled with `aria-invalid`/`aria-describedby` on error.
- Contrast checked against `#0b0f19` background.
- Fully responsive from 360px mobile through wide desktop; mobile nav collapses into a slide-down menu.

## Out of Scope

- Real email delivery / backend API route for the contact form.
- Multi-route pages, blog, or CMS integration.
- Skill proficiency bars or numeric ratings.
- Analytics/tracking integration.

## Deliverables

1. Modular component code as outlined above.
2. Tailwind v4 CSS-first theme config in `globals.css`.
3. Setup, local run, and Vercel deployment instructions.
