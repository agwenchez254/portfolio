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

export type SideProject = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  highlights: string[];
  liveUrl: string;
  imageSrc: string;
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

export const sideProjects: SideProject[] = [
  {
    id: "siteinspect",
    title: "SiteInspect — Construction QA Platform",
    description:
      "A quality-assurance platform for construction teams to run, track, and document site inspections without the paperwork.",
    tags: ["React", "Dashboards", "Workflow Automation"],
    highlights: [
      "GPS-validated, geofenced site inspections",
      "Automated report generation with real-time activity tracking",
      "Centralized dashboard across multiple active sites",
    ],
    liveUrl: "https://site-smart-report.lovable.app",
    imageSrc: "/side-projects/site-smart-report.png",
  },
  {
    id: "majiconnect",
    title: "MajiConnect — Water Delivery Marketplace",
    description:
      "A marketplace connecting Kenyan households and businesses with vetted water vendors, from bottled water to bulk tanker delivery.",
    tags: ["Marketplace", "M-Pesa", "Logistics"],
    highlights: [
      "Real-time order tracking from confirmation to doorstep",
      "M-Pesa & card checkout with subscription plans",
      "Vendor network spanning 47 counties",
    ],
    liveUrl: "https://crystalfreshwater.lovable.app",
    imageSrc: "/side-projects/crystalfreshwater.png",
  },
  {
    id: "lumiere",
    title: "Lumière — Luxury Beauty E-Commerce",
    description:
      "A premium beauty storefront built to make clean, ethically-sourced skincare and fragrance feel as luxurious as the products themselves.",
    tags: ["E-Commerce", "UI/UX", "Next.js"],
    highlights: [
      "Curated shop-by-category browsing experience",
      "Personalized gifting flow with live preview",
      "Membership program for early product launches",
    ],
    liveUrl: "https://celebritybrands.lovable.app",
    imageSrc: "/side-projects/celebritybrands.png",
  },
  {
    id: "freshfold",
    title: "FreshFold — On-Demand Laundry Service",
    description:
      "A booking platform for a door-to-door laundry service, taking customers from \"schedule a pickup\" to \"clean clothes delivered\" in a few taps.",
    tags: ["Booking Flow", "Service Business", "React"],
    highlights: [
      "Instant online booking with flexible time slots",
      "Transparent per-service pricing across wash & fold, dry cleaning, and ironing",
      "Built-in promo codes and a satisfaction-guarantee message",
    ],
    liveUrl: "https://ngaralaundry.lovable.app",
    imageSrc: "/side-projects/ngaralaundry.png",
  },
  {
    id: "safariride",
    title: "SafariRide — Car Rental Platform",
    description:
      "A car-hire platform for tourists, business travelers, and locals across Kenya, covering everything from airport transfers to safari 4x4s.",
    tags: ["Booking Flow", "Travel Tech", "React"],
    highlights: [
      "Live search across self-drive, chauffeur, and safari fleets",
      "Airport pickup/drop-off across major Kenyan cities",
      "M-Pesa, card, and bank-transfer payments",
    ],
    liveUrl: "https://digitalsafaris.lovable.app",
    imageSrc: "/side-projects/digitalsafaris.png",
  },
  {
    id: "marketo",
    title: "Marketo — Multi-Vendor Marketplace",
    description:
      "A marketplace connecting independent sellers and shoppers, with a single unified checkout across vendors for handcrafted, vintage, and everyday goods.",
    tags: ["Marketplace", "E-Commerce", "Next.js"],
    highlights: [
      "50,000+ products across six categories, one unified checkout",
      "Dedicated seller storefronts and onboarding resources",
      "Bank-level secure payments with order tracking",
    ],
    liveUrl: "https://go-get-goodies.lovable.app",
    imageSrc: "/side-projects/go-get-goodies.png",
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
