export type Profile = {
  name: string;
  nickName:string;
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
  liveUrl?: string;
  githubUrl?: string;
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

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  title: string;
  avatarUrl?: string;
};

export type PricingTier = {
  id: string;
  name: string;
  price: string;
  billingNote: string;
  description: string;
  features: string[];
  ctaLabel: string;
  highlighted?: boolean;
};

export const profile: Profile = {
  name: "Enock Agwera",
  nickName:"Agwenchez",
  role: "Senior Full-Stack Engineer",
  tagline:
    "I build resilient, high-traffic systems that bridge banking infrastructure with real user outcomes.",
  bio: "I love to build websites. Love at first site.",
  availability: "Open to opportunities",
  email: "agweraenock76@gmail.com",
  github: "https://github.com/agwenchez",
  linkedin: "https://linkedin.com/in/Enock-Agwera",
  resumeUrl: "/resume.pdf",
};

export const navLinks: NavLink[] = [
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export const projects: Project[] = [
  {
    id: "bnpl",
    title: "Buy Now Pay Later — I&M Bank Digital Lending",
    description:
      "Led the frontend rollout of a Buy Now Pay Later product on the Backbase platform, designing a versatile payment interface for a live retail banking customer base.",
    tags: ["Backbase", "TypeScript", "Angular", "RxJS", "REST APIs"],
    metrics: [
      "35% increase in transaction completion rates",
      "Rolled out across four digital lending modules",
      "Consistent with Backbase design standards across a stable, maintained codebase",
    ],
  },
  {
    id: "unsecured-lending",
    title: "Unsecured Personal Loan Platform",
    description:
      "Built the frontend for a short-term, collateral-free lending product, simplifying the loan application journey and widening customer access to credit.",
    tags: ["Backbase", "JavaScript", "TypeScript", "UX Design"],
    metrics: [
      "22% increase in navigation efficiency across lending screens",
      "Reduced friction across the full loan application flow",
      "Delivered in close collaboration with backend teams and product managers",
    ],
  },
  {
    id: "branch-analytics",
    title: "Branch Performance & Reporting Dashboards",
    description:
      "Dynamic dashboards and visualization tooling that let branch managers monitor sales performance in real time and make data-driven decisions.",
    tags: ["React", "Data Visualization", "Dashboard Development", "REST APIs"],
    metrics: [
      "45% reduction in time to produce leadership reports",
      "Linked 50+ branch locations via shared communication interfaces",
      "Data-informed UI prioritization from ongoing branch-level analysis",
    ],
  },
  {
    id: "afya-kwanza",
    title: "Afya Kwanza — USSD Health Insurance Platform",
    description:
      "A health insurance platform with USSD capabilities built for workers in the transport sector, with RESTful endpoints connecting frontend modules to backend services across seven functional areas.",
    tags: ["Node.js", "REST Services", "USSD", "M-Pesa", "CI/CD"],
    metrics: [
      "Integrated three payment gateways, including M-Pesa and banking APIs",
      "Containerized CI/CD workflow that cut manual deployment steps",
      "Seamless frontend-backend communication across seven service areas",
    ],
    githubUrl: "https://github.com/agwenchez",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    category: "Frontend",
    skills: ["React", "Next.js", "Angular", "TypeScript", "JavaScript", "React Native", "HTML", "CSS"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "REST Services", "API Integration", "API Security", "Payment Integration"],
  },
  {
    category: "Data & Storage",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Database Design"],
  },
  {
    category: "Cloud & DevOps",
    skills: ["Docker", "CI/CD Pipelines", "Microservices", "Container Orchestration", "Cloud Deployment"],
  },
];

export const experience: ExperienceEntry[] = [
  {
    id: "finsense",
    role: "Senior Full Stack Engineer",
    company: "Finsense Africa",
    dateRange: "Mar 2025 — Oct 2025",
    achievements: [
      "Directed full-cycle development of critical banking functionality across frontend and backend, contributing to a 30% boost in platform efficiency and transaction throughput",
      "Enhanced backend infrastructure and optimized database queries, cutting average load times by 20%",
      "Integrated external APIs and payment services, broadening platform functionality and transaction flow",
      "Sustained 99% system uptime through active monitoring and rapid incident handling",
    ],
  },
  {
    id: "im-bank-lending",
    role: "Senior Frontend Developer, Digital Lending",
    company: "I&M Bank Limited",
    dateRange: "Apr 2024 — Mar 2025",
    achievements: [
      "Built the frontend for a short-term lending product on Backbase, simplifying the loan application experience",
      "Led the frontend rollout of a Buy Now Pay Later solution, raising transaction completion rates by 35%",
      "Delivered improvements across lending screens, increasing navigation efficiency by 22%",
      "Implemented enhancements across four digital lending modules while keeping codebases stable and maintainable",
    ],
  },
  {
    id: "im-bank-analytics",
    role: "Senior Frontend Developer, Advanced Analytics",
    company: "I&M Bank Limited",
    dateRange: "Apr 2022 — Mar 2024",
    achievements: [
      "Built dynamic dashboards and visualization tools for branch managers to monitor sales performance",
      "Developed communication interfaces linking 50+ branch locations, strengthening sales network coordination",
      "Designed reporting interfaces for senior leadership, cutting report production time by 45%",
    ],
  },
  {
    id: "mediapal",
    role: "Full Stack Developer",
    company: "Mediapal Limited",
    dateRange: "Feb 2020 — Dec 2021",
    achievements: [
      "Built Afya Kwanza, a USSD-enabled health insurance platform for workers in the transport sector",
      "Integrated three payment gateways, including M-Pesa and banking APIs, for a SACCO member system",
      "Implemented a CI/CD workflow for containerized applications, improving deployment speed",
      "Revamped the company website, driving a 20% increase in traffic through improved UX",
    ],
  },
];

// TODO: replace with real recommendations copied from
// https://www.linkedin.com/in/enock-agwera-863595181/ (quote, name, title).
// avatarUrl values are generic placeholder headshots (i.pravatar.cc) standing
// in for real photos until the quotes above are replaced.
export const testimonials: Testimonial[] = [
  {
    id: "placeholder-1",
    quote: "Placeholder — paste a real LinkedIn recommendation here.",
    name: "Add name",
    title: "Add title · Company",
    avatarUrl: "https://i.pravatar.cc/150?img=12",
  },
  {
    id: "placeholder-2",
    quote: "Placeholder — paste a second real LinkedIn recommendation here.",
    name: "Add name",
    title: "Add title · Company",
    avatarUrl: "https://i.pravatar.cc/150?img=33",
  },
  {
    id: "placeholder-3",
    quote: "Placeholder — paste a third real LinkedIn recommendation here.",
    name: "Add name",
    title: "Add title · Company",
    avatarUrl: "https://i.pravatar.cc/150?img=47",
  },
];

export const pricingTiers: PricingTier[] = [
  {
    id: "audit",
    name: "Audit & Strategy",
    price: "KSh 150,000",
    billingNote: "one-time",
    description: "A focused technical audit for teams who need clarity before committing to a build.",
    features: [
      "Codebase & architecture review",
      "Security and performance assessment",
      "Prioritized engineering roadmap",
      "1 findings walkthrough call",
    ],
    ctaLabel: "Book an Audit",
  },
  {
    id: "sprint",
    name: "Feature Sprint",
    price: "From KSh 650,000",
    billingNote: "per sprint",
    description: "A scoped 2–4 week sprint to design, build, and ship one high-impact feature or integration.",
    features: [
      "Dedicated senior engineer",
      "Daily async progress updates",
      "One core feature or integration shipped",
      "Code review and automated tests included",
      "2 weeks of post-launch support",
    ],
    ctaLabel: "Start a Sprint",
    highlighted: true,
  },
  {
    id: "embedded",
    name: "Embedded Engineer",
    price: "From KSh 900,000",
    billingNote: "per month",
    description: "Ongoing senior engineering capacity embedded in your team, for sustained product velocity.",
    features: [
      "Dedicated hours each week",
      "Sprint planning & architecture ownership",
      "Banking, lending & payment integration expertise",
      "Monthly progress and impact reporting",
    ],
    ctaLabel: "Discuss Engagement",
  },
  {
    id: "care",
    name: "Maintenance & Support",
    price: "From KSh 60,000",
    billingNote: "per month",
    description: "Lightweight, ongoing coverage to keep an existing product healthy, secure, and up to date.",
    features: [
      "Monthly bug triage & fixes",
      "Dependency and security updates",
      "Uptime & error monitoring",
      "Priority email support",
    ],
    ctaLabel: "Ask about Care",
  },
];
