export const profile = {
  name: "Ngo Huu Nghi",
  shortName: "Nghi",
  role: "Full-stack Developer",
  email: "nghiaa1ad0@gmail.com",
  github: "https://github.com/vipker113",
  location: "Ho Chi Minh City, Vietnam",
  tagline:
    "I build web, mobile and desktop products, from fast landing pages to real-time apps people use every day.",
};

export const pillars = [
  { title: "Web", text: "Next.js, React, TypeScript, Tailwind. Fast, SEO-friendly sites with smooth motion." },
  { title: "Mobile", text: "React Native and Expo apps for iOS and Android, with push, offline cache and chat." },
  { title: "Desktop & real-time", text: "Tauri apps, 2.5D worlds with Phaser, live video with LiveKit, multiplayer with Colyseus." },
  { title: "Backend & AI", text: "NestJS, Spring Boot, FastAPI, PostgreSQL. LLM-powered extraction and automation." },
];

export const skills = [
  "TypeScript", "React", "Next.js", "React Native", "Expo", "Tailwind CSS", "GSAP", "Framer Motion",
  "Three.js", "Phaser", "Tauri", "LiveKit", "Colyseus", "Node.js", "NestJS", "Prisma",
  "Spring Boot", "Python", "FastAPI", "PostgreSQL", "Supabase", "Docker", "Cloudflare", "OpenAI",
];

export type Project = {
  title: string;
  kind: string;
  year: string;
  description: string;
  stack: string[];
  /** Optional screenshot in /public, e.g. "/images/projects/office.jpg" */
  image?: string;
  link?: string;
};

export const projects: Project[] = [
  {
    title: "Virtual office & event platform",
    kind: "Web + desktop",
    year: "2026",
    description:
      "A 2.5D walkable office and event hall with exhibitor booths, media slots and live audio/video calls, shipped as a web app and a Tauri desktop app.",
    stack: ["React", "Phaser", "LiveKit", "Tauri", "NestJS", "Prisma"],
    image: "/images/projects/virtual-office.webp",
  },
  {
    title: "Team chat mobile app",
    kind: "iOS + Android",
    year: "2026",
    description:
      "Workspaces, threads, mentions, quick reactions and one notification inbox, with push notifications and offline-first caching.",
    stack: ["React Native", "Expo", "Firebase", "TanStack Query", "NativeWind"],
    image: "/images/projects/team-chat-mobile.webp",
  },
  {
    title: "Recruitment platform & AI job crawler",
    kind: "Full-stack + AI",
    year: "2024 — 2026",
    description:
      "Admin dashboard, landing page and a crawler that pulls jobs from 8 ATS providers, then uses an LLM to extract postings from any career page.",
    stack: ["React", "Next.js", "Spring Boot", "FastAPI", "PostgreSQL", "OpenAI"],
    image: "/images/projects/ai-job-crawler.webp",
  },
  {
    title: "Fintech payment portal",
    kind: "Web app",
    year: "2026",
    description:
      "Client and admin apps in one React 19 monorepo with a shared UI kit, charts and Sentry monitoring, deployed to Cloudflare.",
    stack: ["React 19", "Turborepo", "Zustand", "Recharts", "Cloudflare"],
    image: "/images/projects/fintech-portal.webp",
  },
  {
    title: "Marketing websites",
    kind: "Landing pages",
    year: "2024 — 2026",
    description:
      "Animated landing pages and blogs for clients in Singapore, Australia, Canada and the US, with i18n, CMS-ready content and edge deploys.",
    stack: ["Next.js", "GSAP", "Tailwind", "i18next", "Cloudflare Workers"],
    image: "/images/projects/marketing-websites.webp",
  },
];

export const experience = [
  {
    role: "Full-stack Developer",
    company: "DigiEx",
    period: "2024 — Present",
    points: [
      "Build web, mobile and desktop products end to end for clients across Asia-Pacific and North America.",
      "Work on real-time features: live video, multiplayer rooms, chat and notifications.",
      "Ship AI features such as LLM-powered job extraction and spec-driven development with AI agents.",
    ],
  },
  {
    role: "Frontend Developer Intern",
    company: "IVS Joint Stock Company",
    period: "Jul 2023 — Oct 2023",
    points: [
      "Built a dashboard that monitors water flow at hydroelectric dams in Japan.",
      "React, TypeScript, Redux-Saga, Chart.js and Socket.io.",
    ],
  },
  {
    role: "B.Eng. Software Engineering",
    company: "Industrial University of Ho Chi Minh City",
    period: "Graduated 2024",
    points: [
      "Graduation project: a university management system for rooms, courses, schedules and enrolment.",
    ],
  },
];
