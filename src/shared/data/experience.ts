import type { ExperienceItem } from "./types";

export const experience: ExperienceItem[] = [
  {
    period: "Nov 2026 — Present",
    role: "Full-Stack Developer",
    company: "Wingital",
    location: "Oman · Remote",
    summary:
      "Building business software for the Omani market: a multi-tenant ERP and the ROSETECH e-commerce platform.",
    highlights: [
      "Multi-tenant ERP with Next.js 16, NestJS 11, and Prisma/PostgreSQL.",
      "ROSETECH e-commerce platform with React/Vite, Express 5, and MongoDB.",
      "Bilingual Arabic/English interfaces with full RTL support.",
    ],
    stack: ["Next.js", "NestJS", "TypeScript", "Prisma", "PostgreSQL", "MongoDB", "Redis", "Docker"],
  },
  {
    period: "2024 — 2026",
    role: "React Developer",
    company: "SustainGRC",
    location: "United Kingdom · Remote",
    summary:
      "Front-end development across an ESG (environmental, social, governance) intelligence platform.",
    highlights: [
      "Worked across three product modules: ESG Compass Suite, LevelUp Zero Net, and GreenShield.",
      "Built assessment and reporting interfaces for ESG, decarbonization, and financial services workflows.",
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "REST APIs"],
  },
  {
    period: "2024",
    role: "React Native Developer (Part-time)",
    company: "IVY STEM",
    location: "Remote",
    summary:
      "Contributed to a cross-platform mobile app for a school educational platform.",
    highlights: [
      "API integration and feature development for student and teacher flows.",
    ],
    stack: ["React Native", "Expo", "TypeScript"],
  },
  {
    period: "2023 — 2024",
    role: "Full-Stack Developer",
    company: "Freelance",
    location: "Egypt",
    summary:
      "Delivered full-stack web applications for clients, from e-commerce storefronts to appointment booking.",
    highlights: [
      "End-to-end builds: React front ends, Node.js/Express APIs, MongoDB and PostgreSQL data layers.",
      "Authentication with JWT, form validation, and admin dashboards.",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "PostgreSQL"],
  },
];
