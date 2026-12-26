"use client";

import React, { useRef } from "react";
import { profile } from "@/src/data/portfolio";
import ImageTrail from "./ImageTrail";
import { HiOutlineArrowDownTray } from "react-icons/hi2";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden border-b border-[#262626] bg-[#0a0a0a]"
    >
      <ImageTrail containerRef={heroRef} />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-[10px] border border-[#262626] bg-[#141414]/90 px-3.5 py-1.5 text-sm text-[#ededed]">
            <span
              className="h-2 w-2 rounded-full bg-[#22d3ee]"
              aria-hidden="true"
            />
            <span>{profile.availability}</span>
          </div>

          <h1 className="text-4xl font-semibold tracking-tight text-[#ededed] sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#a1a1a1] sm:text-xl">
            {profile.heroSubtitle}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-[10px] bg-[#ededed] px-5 py-3 text-sm font-medium text-[#0a0a0a] transition-opacity hover:opacity-90"
            >
              View projects
            </a>
            <a
              href={profile.cvDownloadUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#262626] bg-[#141414]/90 px-5 py-3 text-sm font-medium text-[#ededed] transition-colors hover:border-[#22d3ee] hover:text-[#22d3ee]"
            >
              <HiOutlineArrowDownTray className="h-4 w-4" aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
