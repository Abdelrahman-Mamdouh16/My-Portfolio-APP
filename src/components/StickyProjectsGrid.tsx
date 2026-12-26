"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  archivedProjects,
  projects,
  type ArchivedProjectItem,
  type ProjectItem,
} from "@/src/data/portfolio";

interface GridTileData {
  id: string;
  title: string;
  initials: string;
  category: string;
  date: string;
  subtitle: string;
  image?: string;
}

function toTileData(project: ProjectItem): GridTileData {
  return {
    id: project.id,
    title: project.title,
    initials: project.initials,
    category: project.category,
    date: project.date,
    subtitle: project.stack.slice(0, 3).join(" · "),
    image: project.image,
  };
}

function archivedToTileData(item: ArchivedProjectItem, idx: number): GridTileData {
  const words = item.title.replace(/[^a-zA-Z0-9\s]/g, " ").trim().split(/\s+/);
  const initials =
    words.length >= 2
      ? `${words[0][0]}${words[1][0]}`.toUpperCase()
      : item.title.slice(0, 3).toUpperCase();

  return {
    id: `archived-${idx}`,
    title: item.title,
    initials,
    category: "Archive",
    date: item.date,
    subtitle: item.stack.slice(0, 3).join(" · "),
  };
}

const githubMoreTile: GridTileData = {
  id: "github-more",
  title: "40+ More Repositories",
  initials: "GH",
  category: "Open Source",
  date: "GitHub",
  subtitle: "React · Next.js · Node.js",
};

function TileContent({ tile }: { tile: GridTileData }) {
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#262626] bg-[#141414]">
      {tile.image ? (
        <Image
          src={tile.image}
          alt={tile.title}
          fill
          sizes="(max-width: 1200px) 30vw, 360px"
          className="object-cover"
        />
      ) : (
        <div className="flex h-full w-full flex-col justify-between p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-[10px] border border-[#262626] bg-[#0a0a0a] px-2.5 py-1 text-xs text-[#a1a1a1]">
              {tile.category}
            </span>
            <span className="text-xs text-[#a1a1a1]">
              {" "}
              {tile.date}
            </span>
          </div>
          <div className="my-auto text-center">
            <span className="text-4xl font-semibold tracking-tight text-[#ededed]/85">
              {tile.initials}
            </span>
          </div>
          <div>
            <p className="text-sm font-medium text-[#ededed]">{tile.title}</p>
            <p className="mt-1 line-clamp-1 text-xs text-[#a1a1a1]">
              {tile.subtitle}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function StickyRevealTile({
  tile,
  progress,
  revealIndex,
}: {
  tile: GridTileData;
  progress: MotionValue<number>;
  revealIndex: number;
}) {
  const start = 0.02 + revealIndex * 0.045;
  const end = Math.min(start + 0.12, 0.88);

  const opacity = useTransform(progress, [start, end], [0, 1]);
  const scale = useTransform(progress, [start, end], [0.9, 1]);
  const y = useTransform(progress, [start, end], [24, 0]);

  return (
    <motion.div style={{ opacity, scale, y }}>
      <TileContent tile={tile} />
    </motion.div>
  );
}

export default function StickyProjectsGrid() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const col1Y = useTransform(scrollYProgress, [0, 1], ["0%", "-28%"]);
  const col2Y = useTransform(scrollYProgress, [0, 1], ["-28%", "0%"]);
  const col3Y = useTransform(scrollYProgress, [0, 1], ["0%", "-34%"]);
  const gridScale = useTransform(scrollYProgress, [0, 0.7], [1.06, 0.88]);
  const titleOpacity = useTransform(
    scrollYProgress,
    [0, 0.15, 0.82, 1],
    [0, 1, 1, 0]
  );

  // 15 unique tiles (8 featured/main + 6 archived + 1 GitHub CTA) = 5 per column
  const allTiles: GridTileData[] = [
    ...projects.slice(0, 8).map(toTileData),
    ...archivedProjects.map(archivedToTileData),
    githubMoreTile,
  ];

  const col1 = allTiles.filter((_, idx) => idx % 3 === 0);
  const col2 = allTiles.filter((_, idx) => idx % 3 === 1);
  const col3 = allTiles.filter((_, idx) => idx % 3 === 2);

  if (prefersReducedMotion) {
    return (
      <div className="relative hidden overflow-hidden border-b border-[#262626] bg-[#0a0a0a] py-20 md:block">
        <div className="mx-auto grid max-w-[1200px] grid-cols-3 gap-6 px-6 opacity-50">
          <div className="space-y-6">
            {col1.slice(0, 2).map((tile) => (
              <TileContent key={`rm-${tile.id}`} tile={tile} />
            ))}
          </div>
          <div className="space-y-6">
            {col2.slice(0, 2).map((tile) => (
              <TileContent key={`rm-${tile.id}`} tile={tile} />
            ))}
          </div>
          <div className="space-y-6">
            {col3.slice(0, 2).map((tile) => (
              <TileContent key={`rm-${tile.id}`} tile={tile} />
            ))}
          </div>
        </div>
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#0a0a0a]/40">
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
      className="relative z-10 hidden h-[300vh] border-b border-[#262626] bg-[#0a0a0a] md:block"
      aria-hidden="true"
    >
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <motion.div
          style={{ scale: gridScale }}
          className="mx-auto grid w-full max-w-[1200px] grid-cols-3 gap-5 px-6"
        >
          <motion.div style={{ y: col1Y }} className="space-y-5">
            {col1.map((tile, rowIdx) => (
              <StickyRevealTile
                key={tile.id}
                tile={tile}
                progress={scrollYProgress}
                revealIndex={rowIdx * 3}
              />
            ))}
          </motion.div>
          <motion.div style={{ y: col2Y }} className="space-y-5">
            {col2.map((tile, rowIdx) => (
              <StickyRevealTile
                key={tile.id}
                tile={tile}
                progress={scrollYProgress}
                revealIndex={rowIdx * 3 + 1}
              />
            ))}
          </motion.div>
          <motion.div style={{ y: col3Y }} className="space-y-5">
            {col3.map((tile, rowIdx) => (
              <StickyRevealTile
                key={tile.id}
                tile={tile}
                progress={scrollYProgress}
                revealIndex={rowIdx * 3 + 2}
              />
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          style={{ opacity: titleOpacity }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#0a0a0a]/30"
        >
          <p className="rounded-2xl border border-[#262626]/80 bg-[#0a0a0a]/75 px-8 py-4 text-5xl font-semibold tracking-tight text-[#ededed] backdrop-blur-sm lg:text-6xl">
            Selected work
          </p>
        </motion.div>
      </div>
    </div>
  );
}
