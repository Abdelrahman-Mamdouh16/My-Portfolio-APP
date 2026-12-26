"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { profile, skillGroups, stats } from "@/src/data/portfolio";
import {
  SiBootstrap,
  SiDocker,
  SiExpress,
  SiGit,
  SiGithubactions,
  SiJavascript,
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
  SiReactquery,
  SiRedis,
  SiRedux,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVitest,
} from "react-icons/si";
import { TbApi, TbLanguage, TbAccessible } from "react-icons/tb";
import { HiOutlineMapPin, HiOutlineAcademicCap, HiOutlineShieldCheck } from "react-icons/hi2";

const skillIconMap: Record<string, React.ReactNode> = {
  React: <SiReact className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />,
  "Next.js": <SiNextdotjs className="h-3.5 w-3.5 text-[#ededed]" aria-hidden="true" />,
  TypeScript: <SiTypescript className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />,
  JavaScript: <SiJavascript className="h-3.5 w-3.5 text-[#ededed]" aria-hidden="true" />,
  "Tailwind CSS": <SiTailwindcss className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />,
  "Redux Toolkit": <SiRedux className="h-3.5 w-3.5 text-[#a1a1a1]" aria-hidden="true" />,
  "TanStack Query": <SiReactquery className="h-3.5 w-3.5 text-[#a1a1a1]" aria-hidden="true" />,
  "Material UI": <SiMui className="h-3.5 w-3.5 text-[#a1a1a1]" aria-hidden="true" />,
  Mantine: <SiMantine className="h-3.5 w-3.5 text-[#a1a1a1]" aria-hidden="true" />,
  Bootstrap: <SiBootstrap className="h-3.5 w-3.5 text-[#a1a1a1]" aria-hidden="true" />,
  "Node.js": <SiNodedotjs className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />,
  NestJS: <SiNestjs className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />,
  Express: <SiExpress className="h-3.5 w-3.5 text-[#ededed]" aria-hidden="true" />,
  "REST APIs": <TbApi className="h-3.5 w-3.5 text-[#a1a1a1]" aria-hidden="true" />,
  "JWT Auth": <SiJsonwebtokens className="h-3.5 w-3.5 text-[#a1a1a1]" aria-hidden="true" />,
  Redis: <SiRedis className="h-3.5 w-3.5 text-[#a1a1a1]" aria-hidden="true" />,
  PostgreSQL: <SiPostgresql className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />,
  Prisma: <SiPrisma className="h-3.5 w-3.5 text-[#ededed]" aria-hidden="true" />,
  MongoDB: <SiMongodb className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />,
  Mongoose: <SiMongoose className="h-3.5 w-3.5 text-[#a1a1a1]" aria-hidden="true" />,
  "React Native (Expo)": <SiReact className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />,
  Docker: <SiDocker className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />,
  "GitHub Actions CI/CD": <SiGithubactions className="h-3.5 w-3.5 text-[#a1a1a1]" aria-hidden="true" />,
  Git: <SiGit className="h-3.5 w-3.5 text-[#a1a1a1]" aria-hidden="true" />,
  Vercel: <SiVercel className="h-3.5 w-3.5 text-[#ededed]" aria-hidden="true" />,
  Vitest: <SiVitest className="h-3.5 w-3.5 text-[#a1a1a1]" aria-hidden="true" />,
  Playwright: <SiPlaywright className="h-3.5 w-3.5 text-[#a1a1a1]" aria-hidden="true" />,
  "Bilingual Arabic/English UI & RTL": <TbLanguage className="h-3.5 w-3.5 text-[#22d3ee]" aria-hidden="true" />,
  "Accessible components": <TbAccessible className="h-3.5 w-3.5 text-[#a1a1a1]" aria-hidden="true" />,
};

const cardClass =
  "rounded-2xl border border-[#262626] bg-[#141414] p-6 transition-colors duration-200 hover:border-[#22d3ee]";

export default function AboutBento() {
  const prefersReducedMotion = useReducedMotion();
  const photoCardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: photoCardRef,
    offset: ["start end", "end start"],
  });

  const photoY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-20, 20]
  );

  const cardMotionProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
        whileHover: { y: -3 },
      };

  return (
    <section id="about" className="relative z-10 border-b border-[#262626] py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-medium uppercase tracking-widest text-[#a1a1a1]">
          ABOUT
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#ededed] sm:text-4xl">
          Background &amp; capabilities
        </h2>

        <div className="mt-10 grid grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Bio Card (2 cols) */}
          <motion.div
            {...cardMotionProps}
            className={`${cardClass} flex flex-col justify-between sm:col-span-2`}
          >
            <div>
              <span className="text-xs font-medium uppercase tracking-wider text-[#22d3ee]">
                Overview
              </span>
              <p className="mt-4 text-base leading-relaxed text-[#ededed]">
                {profile.bio}
              </p>
            </div>
          </motion.div>

          {/* Photo Card (1 col, parallax, full-fit with clear face) */}
          <motion.div
            ref={photoCardRef}
            {...cardMotionProps}
            className={`${cardClass} relative aspect-[4/5] w-full overflow-hidden p-0 sm:aspect-auto sm:h-[260px]`}
          >
            <motion.div
              style={{ y: photoY }}
              className="relative -top-5 h-[calc(100%+40px)] w-full"
            >
              <Image
                src={profile.portraitPath}
                alt="Portrait of Abdelrahman Mamdouh"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover object-top"
              />
            </motion.div>
          </motion.div>

          {/* Location Card (1 col) */}
          <motion.div
            {...cardMotionProps}
            className={`${cardClass} flex flex-col gap-4`}
          >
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
          </motion.div>

          {/* Tech Stack Card (2 cols, spans 2 rows on lg) */}
          <motion.div
            {...cardMotionProps}
            className={`${cardClass} sm:col-span-2 lg:row-span-2`}
          >
            <span className="text-xs font-medium uppercase tracking-wider text-[#a1a1a1]">
              Tech stack
            </span>
            <div className="mt-5 space-y-5">
              {skillGroups.map((group) => (
                <div key={group.category}>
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
              ))}
            </div>
          </motion.div>

          {/* Stats Card (2 cols, single horizontal row) */}
          <motion.div
            {...cardMotionProps}
            className={`${cardClass} sm:col-span-2`}
          >
            <span className="text-xs font-medium uppercase tracking-wider text-[#a1a1a1]">
              Highlights
            </span>
            <div className="mt-4 grid grid-cols-3 gap-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-semibold text-[#ededed] sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-[#a1a1a1] sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Education Card (1 col) */}
          <motion.div
            {...cardMotionProps}
            className={`${cardClass} flex flex-col gap-4`}
          >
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
          </motion.div>

          {/* Military Service Card (1 col) */}
          <motion.div
            {...cardMotionProps}
            className={`${cardClass} flex flex-col gap-4`}
          >
            <div className="flex items-center justify-between gap-2">
              <HiOutlineShieldCheck
                className="h-5 w-5 shrink-0 text-[#22d3ee]"
                aria-hidden="true"
              />
              <span className="rounded-[10px] border border-[#262626] bg-[#0a0a0a] px-2 py-1 text-[11px] text-[#a1a1a1]">
                {profile.militaryService.period}
              </span>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[#a1a1a1]">
                Military service
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#ededed]">
                {profile.militaryService.title}
              </p>
              <p className="mt-1 text-xs text-[#a1a1a1]">
                {profile.militaryService.note}.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
