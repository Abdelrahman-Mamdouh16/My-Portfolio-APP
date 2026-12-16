import type { SocialLink } from "./types";

export const profile = {
  name: "Abdelrahman Mamdouh",
  fullName: "Abdelrahman Mamdouh Mohamed",
  role: "Full-Stack Developer",
  tagline:
    "I build bilingual Arabic/English web products with React, Next.js, and Node.js — from multi-tenant ERP systems to e-commerce platforms.",
  location: "Cairo, Egypt",
  email: "abdelrahman.mamdouh.161020@gmail.com",
  phone: "+20 155 373 9206",
  phoneHref: "tel:+201553739206",
  cvPath: "/Abdelrahman-Mamdouh-CV.pdf",
  portraitPath: "/photo_2024-08-12_15-29-43.jpg",
  about: [
    "I'm a full-stack developer with 3 years of React and 2 years of Node.js experience. I currently work remotely with Wingital (Oman), where I build a multi-tenant ERP on Next.js and NestJS and an e-commerce platform on React and Express.",
    "Before that, I worked remotely with SustainGRC in the UK on an ESG platform, contributed to a school platform with IVY STEM, and shipped freelance full-stack projects. A thread through all of it: interfaces that work beautifully in both Arabic (RTL) and English.",
    "My toolbox centers on TypeScript end to end — React and Next.js on the front, NestJS and Express on the back, PostgreSQL with Prisma and MongoDB for data, Redis, Docker, and CI/CD to ship it safely.",
  ],
} as const;

export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/Abdelrahman-Mamdouh16" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abdelrahman-mamdouh161020" },
  { label: "Email", href: "mailto:abdelrahman.mamdouh.161020@gmail.com" },
];

export const navItems = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;
