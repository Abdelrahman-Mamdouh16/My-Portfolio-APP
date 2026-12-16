import type { Project } from "./types";

export const projects: Project[] = [
  {
    title: "Multi-Tenant ERP — Wingital",
    period: "2026 — Present",
    context: "Wingital · Oman",
    description:
      "A multi-tenant enterprise resource planning system serving multiple companies from one platform, with tenant isolation, role-based access, and bilingual Arabic/English (RTL) interfaces.",
    stack: ["Next.js 16", "NestJS 11", "TypeScript", "Prisma", "PostgreSQL", "Redis", "Docker"],
    featured: true,
  },
  {
    title: "ROSETECH E-Commerce Platform",
    period: "2026 — Present",
    context: "Wingital · Oman",
    description:
      "A full e-commerce platform: product catalog, cart and checkout flows, and an admin side for managing the store, built as a React front end over an Express API.",
    stack: ["React", "Vite", "Express 5", "MongoDB", "TypeScript"],
    featured: true,
  },
  {
    title: "SustainGRC ESG Platform",
    period: "2024 — 2026",
    context: "SustainGRC · UK",
    description:
      "An ESG intelligence platform spanning three modules — ESG Compass Suite, LevelUp Zero Net, and GreenShield — covering ESG assessments, decarbonization tracking, and financial services reporting.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Chart.js"],
    featured: true,
  },
  {
    title: "Online Doctor Appointment App",
    period: "2024",
    context: "Freelance",
    description:
      "A Vezeeta-style doctor appointment booking app: doctor search and profiles, booking flows, and a Node.js API with JWT authentication, password hashing, and email notifications.",
    stack: ["React", "Redux Toolkit", "Node.js", "Express", "MongoDB", "JWT"],
    featured: true,
  },
  {
    title: "Clothes Shop E-Commerce",
    period: "2026",
    context: "Personal project",
    description:
      "Full-stack e-commerce build with product browsing, a cart system, and reusable UI components, focused on performance and user experience.",
    stack: ["React", "Vite", "Tailwind CSS", "Axios"],
    featured: false,
  },
  {
    title: "School Mobile Application",
    period: "2024",
    context: "IVY STEM",
    description:
      "Cross-platform mobile app for a school educational platform, with API integration and features for students and teachers.",
    stack: ["React Native", "Expo", "TypeScript"],
    featured: false,
  },
  {
    title: "Blog Application",
    period: "2024",
    context: "Personal project",
    description:
      "Full-stack Next.js blog with create, edit, delete, and view flows for posts.",
    stack: ["Next.js", "React", "TypeScript", "Sass"],
    featured: false,
  },
  {
    title: "Fresh Cart E-Commerce",
    period: "2023",
    context: "Personal project",
    description:
      "E-commerce storefront with product browsing, filtering, and a shopping cart, built on a public commerce API.",
    stack: ["React", "Redux Toolkit", "Bootstrap", "Axios"],
    featured: false,
  },
];
