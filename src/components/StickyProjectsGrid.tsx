"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { projects, type ProjectItem } from "@/src/data/portfolio";

function GridTile({ project }: { project: ProjectItem }) {
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#262626] bg-[#141414]">
      {project.image ? (
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 1200px) 30vw, 360px"
          className="object-cover"
        />
      ) : (
        <div className="flex h-full w-full flex-col justify-between p-6">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-[10px] border border-[#262626] bg-[#0a0a0a] px-2.5 py-1 text-xs text-[#a1a1a1]">
              {project.category}
            </span>
            <span className="text-xs text-[#a1a1a1]">
              {" "}
              {project.date}
            </span>
          </div>
          <div className="my-auto text-center">
            <span className="text-4xl font-semibold tracking-tight text-[#ededed]/80">
              {project.initials}
            </span>
          </div>
          <div>
            <p className="text-sm font-medium text-[#ededed]">{project.title}</p>
            <p className="mt-1 line-clamp-1 text-xs text-[#a1a1a1]">
              {project.stack.slice(0, 3).join(" · ")}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function StickyProjectsGrid() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const col1Y = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const col2Y = useTransform(scrollYProgress, [0, 1], ["-30%", "0%"]);
  const col3Y = useTransform(scrollYProgress, [0, 1], ["0%", "-45%"]);
  const gridScale = useTransform(scrollYProgress, [0, 0.7], [1.1, 0.85]);
  const titleOpacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [0, 1, 1, 0]
  );

  const col1 = [projects[0], projects[3], projects[6]].filter(Boolean);
  const col2 = [projects[1], projects[4], projects[7]].filter(Boolean);
  const col3 = [projects[2], projects[5]].filter(Boolean);

  if (prefersReducedMotion) {
    return (
      <div className="relative hidden overflow-hidden border-b border-[#262626] bg-[#0a0a0a] py-20 md:block">
        <div className="mx-auto grid max-w-[1200px] grid-cols-3 gap-6 px-6 opacity-40">
          <div className="space-y-6">
            {col1.slice(0, 2).map((p, i) => (
              <GridTile key={`rm-c1-${p.id}-${i}`} project={p} />
            ))}
          </div>
          <div className="space-y-6">
            {col2.slice(0, 2).map((p, i) => (
              <GridTile key={`rm-c2-${p.id}-${i}`} project={p} />
            ))}
          </div>
          <div className="space-y-6">
            {col3.slice(0, 2).map((p, i) => (
              <GridTile key={`rm-c3-${p.id}-${i}`} project={p} />
            ))}
          </div>
        </div>
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#0a0a0a]/55">
          <p className="text-4xl font-semibold tracking-tight text-[#ededed] lg:text-5xl">
            Selected work
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative hidden h-[300vh] border-b border-[#262626] bg-[#0a0a0a] md:block"
      aria-hidden="true"
    >
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <motion.div
          style={{ scale: gridScale }}
          className="mx-auto grid w-full max-w-[1200px] grid-cols-3 gap-6 px-6"
        >
          <motion.div style={{ y: col1Y }} className="space-y-6">
            {col1.map((p, i) => (
              <GridTile key={`c1-${p.id}-${i}`} project={p} />
            ))}
          </motion.div>
          <motion.div style={{ y: col2Y }} className="space-y-6">
            {col2.map((p, i) => (
              <GridTile key={`c2-${p.id}-${i}`} project={p} />
            ))}
          </motion.div>
          <motion.div style={{ y: col3Y }} className="space-y-6">
            {col3.map((p, i) => (
              <GridTile key={`c3-${p.id}-${i}`} project={p} />
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          style={{ opacity: titleOpacity }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#0a0a0a]/60 backdrop-blur-[2px]"
        >
          <p className="text-5xl font-semibold tracking-tight text-[#ededed] lg:text-6xl">
            Selected work
          </p>
        </motion.div>
      </div>
    </div>
  );
}
