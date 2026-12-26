"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { projects } from "@/src/data/portfolio";

const POOL_SIZE = 8;
const SPAWN_DISTANCE_PX = 90;

function makePlaceholderSvg(initials: string, title: string): string {
  const safeInitials = initials.replace(/[<>&"']/g, "");
  const safeTitle = title.slice(0, 26).replace(/[<>&"']/g, "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="352" height="264" viewBox="0 0 352 264">
    <rect width="352" height="264" rx="16" fill="#141414" stroke="#262626" stroke-width="2"/>
    <circle cx="32" cy="28" r="5" fill="#22d3ee" opacity="0.8"/>
    <circle cx="50" cy="28" r="5" fill="#262626"/>
    <circle cx="68" cy="28" r="5" fill="#262626"/>
    <text x="176" y="132" text-anchor="middle" dominant-baseline="middle" fill="#ededed" font-family="system-ui, sans-serif" font-size="42" font-weight="600" letter-spacing="2">${safeInitials}</text>
    <text x="176" y="182" text-anchor="middle" fill="#a1a1a1" font-family="system-ui, sans-serif" font-size="13">${safeTitle}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

interface ImageTrailProps {
  containerRef: React.RefObject<HTMLElement>;
}

export default function ImageTrail({ containerRef }: ImageTrailProps) {
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const poolIndexRef = useRef(0);
  const srcIndexRef = useRef(0);
  const lastSpawnRef = useRef<{ x: number; y: number } | null>(null);
  const pendingMoveRef = useRef<{ x: number; y: number } | null>(null);
  const rafRef = useRef<number | null>(null);

  const trailSources = useMemo(
    () =>
      projects.map((p) => ({
        src: p.image ?? makePlaceholderSvg(p.initials, p.title),
        alt: p.title,
      })),
    []
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    const spawnAt = (x: number, y: number) => {
      const img = imgRefs.current[poolIndexRef.current];
      if (!img) return;

      const item = trailSources[srcIndexRef.current % trailSources.length];
      srcIndexRef.current += 1;
      poolIndexRef.current = (poolIndexRef.current + 1) % POOL_SIZE;

      img.src = item.src;
      img.alt = item.alt;
      img.style.left = `${x}px`;
      img.style.top = `${y}px`;
      img.style.zIndex = String(10 + srcIndexRef.current);

      img.getAnimations().forEach((anim) => anim.cancel());
      img.animate(
        [
          {
            opacity: 0,
            transform: "translate(-50%, -50%) scale(0.72)",
          },
          {
            opacity: 0.9,
            transform: "translate(-50%, -50%) scale(1)",
            offset: 0.18,
          },
          {
            opacity: 0,
            transform: "translate(-50%, -50%) scale(0.92)",
          },
        ],
        {
          duration: 1000,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "forwards",
        }
      );
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      pendingMoveRef.current = { x, y };

      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        const next = pendingMoveRef.current;
        if (!next) return;

        const last = lastSpawnRef.current;
        if (last) {
          const dx = next.x - last.x;
          const dy = next.y - last.y;
          if (Math.hypot(dx, dy) < SPAWN_DISTANCE_PX) return;
        }

        lastSpawnRef.current = next;
        spawnAt(next.x, next.y);
      });
    };

    container.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      container.removeEventListener("mousemove", handleMouseMove);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [containerRef, trailSources]);

  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {Array.from({ length: POOL_SIZE }).map((_, idx) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={idx}
          ref={(el) => {
            imgRefs.current[idx] = el;
          }}
          src={trailSources[idx % trailSources.length].src}
          alt=""
          width={176}
          height={132}
          className="pointer-events-none absolute left-0 top-0 aspect-[4/3] w-44 rounded-2xl border border-[#262626] object-cover opacity-0 shadow-2xl"
        />
      ))}
    </div>
  );
}
