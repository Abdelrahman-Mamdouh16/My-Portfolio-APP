export type ProjectCategory = "Full-Stack" | "Backend" | "Frontend" | "Mobile";

export interface SocialLink {
  label: "GitHub" | "LinkedIn" | "WhatsApp" | "Email";
  href: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
  stack: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  initials: string;
  date: string;
  category: ProjectCategory;
  featured?: boolean;
  description: string;
  stack: string[];
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface ArchivedProjectItem {
  title: string;
  date: string;
  description: string;
  stack: string[];
}

export const profile = {
  name: "Abdelrahman Mamdouh",
  logo: "AM",
  availability: "Available for work",
  role: "Full-Stack Developer",
  heroSubtitle:
    "Full-Stack Developer building bilingual (Arabic/English) web apps with Next.js, NestJS and React.",
  bio: "I'm a Full-Stack Developer with 3 years of React and 2 years of Node.js experience. I currently work remotely with Wingital (Oman), building a multi-tenant ERP on Next.js and NestJS and an E-commerce platform on React and Express. Before that I worked remotely with SustainGRC (UK) on an ESG platform, contributed to a school platform with IVY STEM, and shipped freelance Full-Stack projects — with interfaces that work seamlessly in both Arabic (RTL) and English.",
  location: "Cairo, Egypt · Open to remote",
  email: "abdelrahman.mamdouh.161020@gmail.com",
  cvPath:
    "https://drive.google.com/file/d/1zFPL3aa3VoVLj-fW-Zl4_2FW_IgtSw3g/view?usp=drivesdk",
  cvDownloadUrl:
    "https://drive.google.com/uc?export=download&id=1zFPL3aa3VoVLj-fW-Zl4_2FW_IgtSw3g",
  portraitPath: "/photo_2024-08-12_15-29-43.jpg",
  education: {
    degree: "B.Sc. Computer Information & AI (Computer Science major)",
    institution: "MTI University",
  },
  militaryService: {
    title: "Egyptian Armed Forces",
    period: "04/2025 to 06/2026",
    note: "'Good Role Model' distinction",
  },
} as const;

export const stats = [
  { value: "3+", label: "Years experience" },
  { value: "50+", label: "Projects", href: "#projects-github" },
  { value: "5", label: "Companies" },
] as const;

export const navItems = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;

export const socials: SocialLink[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/abdelrahman-mamdouh161020/",
  },
  {
    label: "GitHub",
    href: "https://github.com/Abdelrahman-Mamdouh16",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/201553739206",
  },
  {
    label: "Email",
    href: "mailto:abdelrahman.mamdouh.161020@gmail.com",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Redux Toolkit",
      "TanStack Query",
      "React Hook Form",
      "Zod",
      "Material UI",
      "Mantine",
      "Bootstrap",
    ],
  },
  {
    category: "Backend",
    items: [
      "Node.js",
      "NestJS",
      "Express",
      "REST APIs",
      "Socket.IO",
      "Swagger / OpenAPI",
      "JWT Auth",
      "Redis",
    ],
  },
  {
    category: "Database",
    items: ["PostgreSQL", "Prisma", "MongoDB", "Mongoose"],
  },
  {
    category: "Mobile",
    items: ["React Native (Expo)"],
  },
  {
    category: "DevOps & Testing",
    items: [
      "Docker",
      "Turborepo",
      "GitHub Actions CI/CD",
      "Git",
      "Vercel",
      "Vitest",
      "Jest",
      "Supertest",
      "Playwright",
    ],
  },
  {
    category: "Other",
    items: [
      "Bilingual Arabic/English UI & RTL",
      "Gemini AI",
      "Accessible components",
    ],
  },
];

export const experience: ExperienceItem[] = [
  {
    company: "Wingital",
    role: "Full-Stack Developer",
    period: "Nov 2026 – Present",
    location: "Oman · Remote",
    highlights: [
      "Multi-tenant ERP built with Next.js 16, NestJS 11, and Prisma/PostgreSQL.",
      "ROSETECH E-commerce platform built with React/Vite, Express 5, and MongoDB.",
      "Bilingual Arabic/English interfaces with full RTL layout support.",
    ],
    stack: [
      "Next.js 16",
      "NestJS 11",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Docker",
    ],
  },
  {
    company: "Freelance",
    role: "Full-Stack Developer",
    period: "Jul 2025 – Oct 2026",
    location: "Egypt",
    highlights: [
      "Delivered end-to-end web apps from E-commerce storefronts to appointment booking systems.",
      "Built React front ends, Node.js/Express APIs, MongoDB & PostgreSQL data layers, and JWT authentication.",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "PostgreSQL", "JWT"],
  },
  {
    company: "SustainGRC",
    role: "React Developer",
    period: "Apr 2024 – Jul 2025",
    location: "United Kingdom · Remote",
    highlights: [
      "Frontend development across an ESG intelligence platform spanning three modules: ESG Compass Suite, LevelUp Zero Net, and GreenShield.",
      "Built assessment, decarbonization tracking, and financial services reporting interfaces.",
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Mantine", "Chart.js"],
  },
  {
    company: "IVY STEM International Schools",
    role: "React Native Developer",
    period: "Dec 2024 – Apr 2025",
    location: "Part-time · Remote",
    highlights: [
      "Contributed to a cross-platform mobile app for a school educational platform.",
      "Implemented API integration and features for student and teacher flows.",
    ],
    stack: ["React Native", "Expo", "TypeScript"],
  },
  {
    company: "GamifierSA",
    role: "Frontend React Developer Intern",
    period: "May 2024 – Jun 2024",
    location: "Remote",
    highlights: [
      "Built responsive Frontend interfaces and interactive UI components with React.",
    ],
    stack: ["React", "JavaScript", "Sass"],
  },
  {
    company: "Itrax Academy",
    role: "Frontend Developer Intern",
    period: "Jan 2020 – Mar 2020",
    location: "Egypt",
    highlights: [
      "Developed foundational web interfaces using HTML, CSS, and JavaScript.",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Bootstrap"],
  },
];

export const projects: ProjectItem[] = [
  {
    id: "wingital-erp",
    title: "Multi-Tenant ERP — Wingital",
    initials: "ERP",
    date: "Nov 2026 – Present",
    category: "Full-Stack",
    featured: true,
    description:
      "Multi-tenant enterprise resource planning system serving multiple companies with tenant isolation, role-based access, and bilingual Arabic/English (RTL) interfaces.",
    stack: [
      "Next.js 16",
      "NestJS 11",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "Docker",
    ],
  },
  {
    id: "rosetech-ecommerce",
    title: "ROSETECH E-commerce Platform",
    initials: "RT",
    date: "Nov 2026 – Present",
    category: "Full-Stack",
    featured: true,
    description:
      "Full E-commerce platform for the Omani market with product catalog, cart and checkout flows, and an admin dashboard over an Express API.",
    stack: ["React", "Vite", "Express 5", "MongoDB", "TypeScript"],
  },
  {
    id: "sigha",
    title: "Sigha — AI Legal Document Generator",
    initials: "SG+",
    date: "Sep 2026",
    category: "Full-Stack",
    featured: true,
    description:
      "Arabic-first AI-assisted legal document draft generator (Gemini AI + deterministic fallback) with multi-step forms, A4 preview, and print-ready Arabic PDF export.",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Gemini AI",
      "Puppeteer",
      "Vitest",
    ],
    githubUrl: "https://github.com/Abdelrahman-Mamdouh16/sigha",
    liveUrl: "https://sigha-beige.vercel.app",
  },
  {
    id: "projectflow",
    title: "ProjectFlow — Monorepo Task Tracker",
    initials: "PF",
    date: "Sep 2026",
    category: "Full-Stack",
    featured: true,
    description:
      "Full-Stack project and task tracker monorepo (Organizations, Projects, Tasks, and discussion threads) built with NestJS 11, Next.js 16, MongoDB, and Jest/Supertest.",
    stack: [
      "Turborepo",
      "Next.js 16",
      "NestJS 11",
      "MongoDB",
      "TanStack Query",
      "Zod",
    ],
    githubUrl: "https://github.com/Abdelrahman-Mamdouh16/Full-Stack-Assessment-Task",
    liveUrl: "https://web-omega-beryl-38.vercel.app",
  },
  {
    id: "appointment-booking-api",
    title: "Appointment Booking API",
    initials: "ABA",
    date: "Sep 2026",
    category: "Backend",
    description:
      "Real-time appointment slot booking and cancellation API with Socket.IO live state broadcasts, Prisma persistence, OpenAPI/Swagger UI docs, and Vitest.",
    stack: ["Node.js", "TypeScript", "Express", "Prisma", "Socket.IO", "Swagger"],
    githubUrl: "https://github.com/Abdelrahman-Mamdouh16/Appointment-Booking-API",
  },
  {
    id: "ecommerce-backend-api",
    title: "E-commerce Backend API",
    initials: "ECA",
    date: "Aug 2026",
    category: "Backend",
    description:
      "TypeScript E-commerce REST API with JWT auth, Cloudinary media uploads via Multer, voucher codes, Joi validation, and Nodemailer notifications.",
    stack: ["Node.js", "TypeScript", "Express", "MongoDB", "Cloudinary", "JWT"],
    githubUrl: "https://github.com/Abdelrahman-Mamdouh16/Ecommerce-App",
    liveUrl: "https://ecommerce-app-eight-azure.vercel.app",
  },
  {
    id: "user-data-handling",
    title: "User Data Handling API",
    initials: "UDH",
    date: "Aug 2026",
    category: "Backend",
    description:
      "RESTful API for user profile management with JWT authentication, role-based access control (admin/user), Joi validation, and Vitest test suite.",
    stack: ["Node.js", "TypeScript", "Express", "MongoDB", "JWT", "Vitest"],
    githubUrl: "https://github.com/Abdelrahman-Mamdouh16/UserDataHandling",
    liveUrl: "https://user-data-handling-teal.vercel.app/",
  },
  {
    id: "clothes-shop",
    title: "Clothes Shop E-commerce",
    initials: "CS",
    date: "Jun 2026",
    category: "Full-Stack",
    description:
      "Full-Stack E-commerce application with product browsing, cart system, analytics charts, and reusable UI components.",
    stack: ["React", "Vite", "Mantine", "Tailwind CSS", "Axios", "Chart.js"],
    githubUrl: "https://github.com/Abdelrahman-Mamdouh16/clothesShop",
    liveUrl: "https://clothes-shop-murex.vercel.app",
  },
  {
    id: "sustaingrc",
    title: "SustainGRC Intelligent Platform",
    initials: "SG",
    date: "Jul 2024",
    category: "Frontend",
    description:
      "ESG intelligence platform across ESG Compass Suite, LevelUp Zero Net, and GreenShield for assessments, decarbonization, and financial reporting.",
    stack: ["React", "Vite", "TypeScript", "Mantine", "Tailwind CSS", "Chart.js"],
  },
  {
    id: "school-mobile",
    title: "School Mobile Application",
    initials: "IVY",
    date: "Sep 2024",
    category: "Mobile",
    description:
      "Cross-platform mobile app for IVY STEM International Schools with API integration and dedicated student and teacher flows.",
    stack: ["React Native", "Expo", "TypeScript"],
  },
  {
    id: "online-doc",
    title: "Online Doctor Appointment",
    initials: "DOC",
    date: "Jan 2024",
    category: "Full-Stack",
    description:
      "Full-Stack doctor appointment booking platform (React frontend + Node.js/Express/MongoDB backend) with doctor search, JWT auth, and email notifications.",
    stack: [
      "React",
      "Redux Toolkit",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
    ],
    githubUrl: "https://github.com/Abdelrahman-Mamdouh16/Online-Doc-App",
    liveUrl: "https://online-doc-app.vercel.app",
  },
  {
    id: "fresh-cart",
    title: "Fresh Cart E-commerce",
    initials: "FC",
    date: "Oct 2023",
    category: "Frontend",
    description:
      "E-commerce storefront with product browsing, filtering, and shopping cart features powered by Redux Toolkit and REST APIs.",
    stack: ["React", "Redux Toolkit", "Bootstrap", "Axios"],
    githubUrl: "https://github.com/Abdelrahman-Mamdouh16/Fresh-Cart-main_v2_final",
    liveUrl: "https://fresh-cart-main-v2-final.vercel.app",
  },
  {
    id: "blog-app",
    title: "Blog Application (Next.js)",
    initials: "BLG",
    date: "May 2024",
    category: "Full-Stack",
    description:
      "Full-Stack Next.js blog application supporting create, edit, delete, and view workflows with form validation.",
    stack: ["Next.js", "React", "TypeScript", "Formik", "Sass"],
    githubUrl: "https://github.com/Abdelrahman-Mamdouh16/Blog-Application-Task",
    liveUrl: "https://blog-application-task.vercel.app",
  },
];

// Older learning & minor projects kept for reference, not rendered in the UI
export const archivedProjects: ArchivedProjectItem[] = [
  {
    title: "Showed-cart-item",
    date: "Jun 2024",
    description: "Small Next.js app",
    stack: ["Next.js", "React", "TypeScript", "Bootstrap"],
  },
  {
    title: "START FRAMEWORK",
    date: "Jan 2023",
    description: "Starter project on React.js",
    stack: ["React", "Bootstrap"],
  },
  {
    title: "Yafoz-Project",
    date: "May 2024",
    description: "First project at GamifierSA",
    stack: ["HTML", "CSS", "Sass", "JavaScript"],
  },
  {
    title: "Weather API",
    date: "Apr 2023",
    description: "Real-time weather information web app using a third-party API.",
    stack: ["HTML", "CSS", "Sass", "JavaScript"],
  },
  {
    title: "MealsApp",
    date: "Mar 2023",
    description: "Meal recipe discovery app with search and filtering.",
    stack: ["HTML", "CSS", "Sass", "JavaScript"],
  },
  {
    title: "DanielsProject",
    date: "Feb 2023",
    description: "Portfolio website template built with HTML, CSS, Sass, and JavaScript.",
    stack: ["HTML", "CSS", "Sass", "JavaScript"],
  },
];
