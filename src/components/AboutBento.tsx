"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { profile, skillGroups, stats } from "@/src/data/portfolio";
import {
  SiBootstrap,
  SiDocker,
  SiExpress,
  SiGit,
  SiGithubactions,
  SiGooglegemini,
  SiJavascript,
  SiJest,
  SiJsonwebtokens,
  SiMantine,
  SiMongodb,
  SiMongoose,
  SiMui,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPlaywright,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiReacthookform,
  SiReactquery,
  SiRedis,
  SiRedux,
  SiShadcnui,
  SiSocketdotio,
  SiSwagger,
  SiTailwindcss,
  SiTestinglibrary,
  SiTurborepo,
  SiTypescript,
  SiVercel,
  SiVitest,
  SiZod,
} from "react-icons/si";
import { TbApi, TbLanguage, TbAccessible } from "react-icons/tb";
import {
  HiOutlineMapPin,
  HiOutlineAcademicCap,
  HiOutlineShieldCheck,
} from "react-icons/hi2";

const skillIconMap: Record<string, React.ReactNode> = {
  React: <SiReact className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />,
  "Next.js": <SiNextdotjs className="h-3.5 w-3.5 text-[#ededed]" aria-hidden="true" />,
  TypeScript: <SiTypescript className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />,
  JavaScript: <SiJavascript className="h-3.5 w-3.5 text-[#ededed]" aria-hidden="true" />,
  "Tailwind CSS": <SiTailwindcss className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />,
  "shadcn/ui": <SiShadcnui className="h-3.5 w-3.5 text-[#ededed]" aria-hidden="true" />,
  "Redux Toolkit": <SiRedux className="h-3.5 w-3.5 text-[#a1a1a1]" aria-hidden="true" />,
  "TanStack Query": <SiReactquery className="h-3.5 w-3.5 text-[#a1a1a1]" aria-hidden="true" />,
  "React Hook Form": <SiReacthookform className="h-3.5 w-3.5 text-[#a1a1a1]" aria-hidden="true" />,
  Zod: <SiZod className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />,
  "Material UI": <SiMui className="h-3.5 w-3.5 text-[#a1a1a1]" aria-hidden="true" />,
  Mantine: <SiMantine className="h-3.5 w-3.5 text-[#a1a1a1]" aria-hidden="true" />,
  Bootstrap: <SiBootstrap className="h-3.5 w-3.5 text-[#a1a1a1]" aria-hidden="true" />,
  "Node.js": <SiNodedotjs className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />,
  NestJS: <SiNestjs className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />,
  Express: <SiExpress className="h-3.5 w-3.5 text-[#ededed]" aria-hidden="true" />,
  "REST APIs": <TbApi className="h-3.5 w-3.5 text-[#a1a1a1]" aria-hidden="true" />,
  "Socket.IO": <SiSocketdotio className="h-3.5 w-3.5 text-[#ededed]" aria-hidden="true" />,
  "Swagger / OpenAPI": <SiSwagger className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />,
  "JWT Auth": <SiJsonwebtokens className="h-3.5 w-3.5 text-[#a1a1a1]" aria-hidden="true" />,
  Redis: <SiRedis className="h-3.5 w-3.5 text-[#a1a1a1]" aria-hidden="true" />,
  PostgreSQL: <SiPostgresql className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />,
  Prisma: <SiPrisma className="h-3.5 w-3.5 text-[#ededed]" aria-hidden="true" />,
  MongoDB: <SiMongodb className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />,
  Mongoose: <SiMongoose className="h-3.5 w-3.5 text-[#a1a1a1]" aria-hidden="true" />,
  "React Native (Expo)": <SiReact className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />,
  Docker: <SiDocker className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />,
  Turborepo: <SiTurborepo className="h-3.5 w-3.5 text-[#ededed]" aria-hidden="true" />,
  "GitHub Actions CI/CD": <SiGithubactions className="h-3.5 w-3.5 text-[#a1a1a1]" aria-hidden="true" />,
  Git: <SiGit className="h-3.5 w-3.5 text-[#a1a1a1]" aria-hidden="true" />,
  Vercel: <SiVercel className="h-3.5 w-3.5 text-[#ededed]" aria-hidden="true" />,
  Vitest: <SiVitest className="h-3.5 w-3.5 text-[#a1a1a1]" aria-hidden="true" />,
  Jest: <SiJest className="h-3.5 w-3.5 text-[#a1a1a1]" aria-hidden="true" />,
  Supertest: <SiTestinglibrary className="h-3.5 w-3.5 text-[#a1a1a1]" aria-hidden="true" />,
  Playwright: <SiPlaywright className="h-3.5 w-3.5 text-[#a1a1a1]" aria-hidden="true" />,
  "Bilingual Arabic/English UI & RTL": <TbLanguage className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />,
  "Gemini AI": <SiGooglegemini className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />,
  "Accessible components": <TbAccessible className="h-3.5 w-3.5 text-[#a1a1a1]" aria-hidden="true" />,
};

const cardClass =
  "h-full rounded-2xl border border-[#262626] bg-[#141414] p-6 transition-[border-color,transform] duration-200 hover:-translate-y-[3px] hover:border-[#22d3ee] motion-reduce:hover:translate-y-0";

function SkillGroupBlock({ category }: { category: string }) {
  const group = skillGroups.find((g) => g.category === category);
  if (!group) return null;

  return (
    <div>
      <p className="mb-2.5 text-xs font-medium text-[#a1a1a1]">
        {group.category}
      </p>
      <div className="flex flex-wrap gap-2">
        {group.items.map((skill) => (
          <span
            key={skill}
            className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#262626] bg-[#0a0a0a] px-2.5 py-1.5 text-xs text-[#ededed]"
          >
            {skillIconMap[skill] ?? null}
            <span>{skill}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function AboutBento() {
  const prefersReducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const techRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    setIsDesktop(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const enableStickyReveal = isDesktop && !prefersReducedMotion;

  const { scrollYProgress: stageProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  const { scrollYProgress: techProgress } = useScroll({
    target: techRef,
    offset: ["start 90%", "start 55%"],
  });

  // Sticky desktop sequential reveal:
  // 0% -> Overview only
  // 6% -> 28%: Photo
  const photoRevealOpacity = useTransform(stageProgress, [0.06, 0.28], [0, 1]);
  const photoRevealY = useTransform(stageProgress, [0.06, 0.28], [20, 0]);

  // 30% -> 52%: Location & Currently
  const sideOpacity = useTransform(stageProgress, [0.3, 0.52], [0, 1]);
  const sideY = useTransform(stageProgress, [0.3, 0.52], [20, 0]);

  // 55% -> 80%: Highlights, Education & Military Service
  const row3Opacity = useTransform(stageProgress, [0.55, 0.8], [0, 1]);
  const row3Y = useTransform(stageProgress, [0.55, 0.8], [20, 0]);

  // Tech Stack reveals as user scrolls past the sticky stage
  const techOpacity = useTransform(techProgress, [0, 1], [0, 1]);
  const techY = useTransform(techProgress, [0, 1], [24, 0]);

  return (
    <section
      id="about"
      className="relative z-10 border-b border-[#262626] py-20 lg:py-0 lg:pb-24"
    >
      {/* Stage 1: Sticky on lg desktop so Overview is shown first, then cards appear in place on scroll */}
      <div ref={stageRef} className="lg:h-[220vh]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:sticky lg:top-16 lg:px-8 lg:py-12">
          <p className="text-xs font-medium uppercase tracking-widest text-[#a1a1a1]">
            ABOUT
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#ededed] sm:text-4xl">
            Background &amp; capabilities
          </h2>

          <div className="mt-8 grid grid-cols-1 auto-rows-auto gap-4 md:grid-cols-2 lg:grid-cols-4">
            {/* 1. Overview (always visible on entry) */}
            <div className="order-1 md:col-span-2 md:order-1 lg:col-span-2 lg:row-span-2">
              <div className={`${cardClass} flex flex-col justify-between`}>
                <div>
                  <span className="text-xs font-medium uppercase tracking-wider text-[#22d3ee]">
                    Overview
                  </span>
                  <p className="mt-4 text-lg leading-relaxed text-[#ededed]">
                    {profile.bio}
                  </p>
                </div>
              </div>
            </div>

            {/* 2. Photo (appears on scroll) */}
            <motion.div
              style={
                enableStickyReveal
                  ? { opacity: photoRevealOpacity, y: photoRevealY }
                  : undefined
              }
              className="order-2 md:order-2 md:col-span-1 md:row-span-2"
            >
              <div className="relative aspect-[4/5] h-full w-full overflow-hidden rounded-2xl border border-[#262626] bg-[#141414] transition-[border-color,transform] duration-200 hover:-translate-y-[3px] hover:border-[#22d3ee] motion-reduce:hover:translate-y-0 md:aspect-auto md:min-h-[260px]">
                <Image
                  src={profile.portraitPath}
                  alt="Portrait of Abdelrahman Mamdouh"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top"
                />
              </div>
            </motion.div>

            {/* 3a. Location (appears on scroll after Photo) */}
            <motion.div
              style={
                enableStickyReveal
                  ? { opacity: sideOpacity, y: sideY }
                  : undefined
              }
              className="order-4 md:order-3 md:col-span-1"
            >
              <div className={`${cardClass} flex flex-col justify-between gap-4`}>
                <HiOutlineMapPin
                  className="h-5 w-5 text-[#22d3ee]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#a1a1a1]">
                    Location
                  </p>
                  <p className="mt-1.5 text-base font-medium text-[#ededed]">
                    {profile.location}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* 3b. Currently (appears on scroll with Location) */}
            <motion.div
              style={
                enableStickyReveal
                  ? { opacity: sideOpacity, y: sideY }
                  : undefined
              }
              className="order-3 md:order-4 md:col-span-1"
            >
              <div className={`${cardClass} flex flex-col justify-between gap-4`}>
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22d3ee] opacity-75 motion-reduce:animate-none" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#22d3ee]" />
                  </span>
                  <span className="text-xs font-medium uppercase tracking-wider text-[#a1a1a1]">
                    CURRENTLY
                  </span>
                </div>
                <div>
                  <p className="text-base font-medium text-[#ededed]">
                    Full-Stack Developer @ Wingital
                  </p>
                  <p className="mt-1 text-xs text-[#a1a1a1]">Oman · Remote</p>
                </div>
              </div>
            </motion.div>

            {/* 4a. Highlights */}
            <motion.div
              style={
                enableStickyReveal
                  ? { opacity: row3Opacity, y: row3Y }
                  : undefined
              }
              className="order-5 md:col-span-2 lg:col-span-2"
            >
              <div className={`${cardClass} flex flex-col justify-between`}>
                <span className="text-xs font-medium uppercase tracking-wider text-[#a1a1a1]">
                  Highlights
                </span>
                <div className="mt-4 grid grid-cols-3 gap-4">
                  {stats.map((stat) =>
                    "href" in stat && stat.href ? (
                      <a
                        key={stat.label}
                        href={stat.href}
                        className="group block rounded-[10px] transition-colors hover:text-[#22d3ee]"
                      >
                        <p className="text-2xl font-semibold text-[#ededed] transition-colors group-hover:text-[#22d3ee] sm:text-3xl">
                          {stat.value}
                        </p>
                        <p className="mt-1 text-xs text-[#a1a1a1] underline-offset-4 group-hover:underline sm:text-sm">
                          {stat.label}
                        </p>
                      </a>
                    ) : (
                      <div key={stat.label}>
                        <p className="text-2xl font-semibold text-[#ededed] sm:text-3xl">
                          {stat.value}
                        </p>
                        <p className="mt-1 text-xs text-[#a1a1a1] sm:text-sm">
                          {stat.label}
                        </p>
                      </div>
                    )
                  )}
                </div>
              </div>
            </motion.div>

            {/* 4b. Education */}
            <motion.div
              style={
                enableStickyReveal
                  ? { opacity: row3Opacity, y: row3Y }
                  : undefined
              }
              className="order-6 md:col-span-1"
            >
              <div className={`${cardClass} flex flex-col justify-between gap-4`}>
                <HiOutlineAcademicCap
                  className="h-5 w-5 text-[#22d3ee]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#a1a1a1]">
                    Education
                  </p>
                  <p className="mt-1.5 text-sm font-medium leading-snug text-[#ededed]">
                    {profile.education.degree}
                  </p>
                  <p className="mt-1 text-xs text-[#a1a1a1]">
                    {profile.education.institution}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* 4c. Military Service (no date) */}
            <motion.div
              style={
                enableStickyReveal
                  ? { opacity: row3Opacity, y: row3Y }
                  : undefined
              }
              className="order-7 md:col-span-1"
            >
              <div className={`${cardClass} flex flex-col justify-between gap-4`}>
                <HiOutlineShieldCheck
                  className="h-5 w-5 text-[#22d3ee]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#a1a1a1]">
                    Military service
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#ededed]">
                    {profile.militaryService.title}
                  </p>
                  <p className="mt-1 text-xs text-[#a1a1a1]">
                    {profile.militaryService.note}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Stage 2: Tech Stack appears as user scrolls down past the sticky stage */}
      <div
        ref={techRef}
        className="mx-auto mt-4 max-w-[1200px] px-4 sm:px-6 lg:mt-0 lg:px-8"
      >
        <motion.div
          style={
            enableStickyReveal
              ? { opacity: techOpacity, y: techY }
              : undefined
          }
        >
          <div className={cardClass}>
            <span className="text-xs font-medium uppercase tracking-wider text-[#a1a1a1]">
              Tech stack
            </span>
            <div className="mt-5 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              <div>
                <SkillGroupBlock category="Frontend" />
              </div>
              <div className="space-y-6">
                <SkillGroupBlock category="Backend" />
                <SkillGroupBlock category="Database" />
              </div>
              <div className="space-y-6 md:col-span-2 lg:col-span-1">
                <SkillGroupBlock category="Mobile" />
                <SkillGroupBlock category="DevOps & Testing" />
              </div>
              <div className="border-t border-[#262626] pt-6 md:col-span-2 lg:col-span-3">
                <SkillGroupBlock category="Other" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
