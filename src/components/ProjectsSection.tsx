"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  projects,
  type ProjectCategory,
  type ProjectItem,
} from "@/src/data/portfolio";
import { HiOutlineArrowTopRightOnSquare, HiOutlineCodeBracket } from "react-icons/hi2";

type FilterTab = "All" | ProjectCategory;
const filterTabs: FilterTab[] = [
  "All",
  "Full-Stack",
  "Backend",
  "Frontend",
  "Mobile",
];

function ProjectCard({
  project,
  featured = false,
}: {
  project: ProjectItem;
  featured?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const mediaRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: mediaRef,
    offset: ["start end", "end start"],
  });

  const mediaY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-14, 14]
  );

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#262626] bg-[#141414] transition-colors duration-200 hover:border-[#22d3ee]"
    >
      <div
        ref={mediaRef}
        className={`relative w-full overflow-hidden border-b border-[#262626] bg-[#0a0a0a] ${
          featured ? "aspect-[16/9]" : "aspect-[16/10]"
        }`}
      >
        <motion.div
          style={{ y: mediaY }}
          className="relative h-[calc(100%+28px)] w-full -top-3.5"
        >
          {project.image ? (
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes={
                featured
                  ? "(max-width: 768px) 100vw, 50vw"
                  : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              }
              className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#101010]">
              <span className="text-3xl font-semibold tracking-wider text-[#ededed]/70">
                {project.initials}
              </span>
            </div>
          )}
        </motion.div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-lg font-semibold text-[#ededed]">
              {project.title}
            </h3>
            <span className="shrink-0 text-xs text-[#a1a1a1]">
              {project.date}
            </span>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-[#a1a1a1]">
            {project.description}
          </p>
        </div>

        <div className="mt-6">
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-[10px] border border-[#262626] bg-[#0a0a0a] px-2.5 py-1 text-xs text-[#ededed]"
              >
                {tech}
              </span>
            ))}
          </div>

          {(project.liveUrl || project.githubUrl) && (
            <div className="mt-5 flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#ededed] px-3.5 py-2 text-xs font-medium text-[#0a0a0a] transition-opacity hover:opacity-90"
                >
                  <HiOutlineArrowTopRightOnSquare
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  />
                  <span>Live</span>
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#262626] bg-[#0a0a0a] px-3.5 py-2 text-xs font-medium text-[#ededed] transition-colors hover:border-[#22d3ee] hover:text-[#22d3ee]"
                >
                  <HiOutlineCodeBracket
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  />
                  <span>Code</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function ProjectsSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>("All");

  const filteredProjects = useMemo(() => {
    if (activeTab === "All") return projects;
    return projects.filter((p) => p.category === activeTab);
  }, [activeTab]);

  const featuredProjects = useMemo(
    () => filteredProjects.filter((p) => p.featured),
    [filteredProjects]
  );

  const regularProjects = useMemo(
    () => filteredProjects.filter((p) => !p.featured),
    [filteredProjects]
  );

  return (
    <section id="projects" className="relative z-10 border-b border-[#262626] py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-[#a1a1a1]">
              PROJECTS
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#ededed] sm:text-4xl">
              Selected projects
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {filterTabs.map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-[10px] border px-3.5 py-2 text-xs font-medium transition-colors ${
                    active
                      ? "border-[#22d3ee] bg-[#141414] text-[#22d3ee]"
                      : "border-[#262626] bg-[#141414] text-[#a1a1a1] hover:text-[#ededed]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {featuredProjects.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} featured />
            ))}
          </div>
        )}

        {regularProjects.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {regularProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}

        <div
          id="projects-github"
          className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#262626] bg-[#141414] p-6 sm:flex-row"
        >
          <div>
            <p className="text-sm font-medium text-[#ededed]">
              Want to explore more of my work?
            </p>
            <p className="mt-1 text-xs text-[#a1a1a1]">
              40+ open-source repositories and client builds are available on GitHub.
            </p>
          </div>
          <a
            href="https://github.com/Abdelrahman-Mamdouh16?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-[10px] border border-[#262626] bg-[#0a0a0a] px-4 py-2.5 text-xs font-medium text-[#ededed] transition-colors hover:border-[#22d3ee] hover:text-[#22d3ee]"
          >
            <span>View all on GitHub</span>
            <HiOutlineArrowTopRightOnSquare className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
