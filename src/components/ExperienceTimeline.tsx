"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { experience } from "@/src/data/portfolio";

export default function ExperienceTimeline() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 75%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="relative z-10 border-b border-[#262626] py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-medium uppercase tracking-widest text-[#a1a1a1]">
          EXPERIENCE
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#ededed] sm:text-4xl">
          Where I&apos;ve worked
        </h2>

        <div ref={containerRef} className="relative mt-12 pl-8 sm:pl-10">
          {/* Static background track */}
          <div
            className="absolute bottom-2 left-2.5 top-2 w-px bg-[#262626] sm:left-3"
            aria-hidden="true"
          />
          {/* Animated cyan progress line */}
          <motion.div
            style={{
              scaleY: prefersReducedMotion ? 1 : lineScaleY,
              transformOrigin: "top",
            }}
            className="absolute bottom-2 left-2.5 top-2 w-px bg-[#22d3ee] sm:left-3"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {experience.map((item) => (
              <motion.article
                key={`${item.company}-${item.period}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-2xl border border-[#262626] bg-[#141414] p-6 transition-colors duration-200 hover:border-[#22d3ee]"
              >
                <span
                  className="absolute -left-[27px] top-7 h-3 w-3 rounded-full border-2 border-[#22d3ee] bg-[#0a0a0a] sm:-left-[33px]"
                  aria-hidden="true"
                />

                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-[#ededed]">
                      {item.company}
                    </h3>
                    <p className="text-sm font-medium text-[#22d3ee]">
                      {item.role}
                    </p>
                  </div>
                  <div className="text-xs text-[#a1a1a1] sm:text-right">
                    <p>{item.period}</p>
                    <p className="mt-0.5">{item.location}</p>
                  </div>
                </div>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#a1a1a1]">
                  {item.highlights.map((point) => (
                    <li key={point} className="flex gap-2.5">
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#22d3ee]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[10px] border border-[#262626] bg-[#0a0a0a] px-2.5 py-1 text-xs text-[#ededed]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
