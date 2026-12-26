"use client";

import React, { useEffect, useState } from "react";
import { navItems, profile } from "@/src/data/portfolio";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import { HiOutlineArrowDownTray } from "react-icons/hi2";

export default function Navbar() {
  const [activeId, setActiveId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[#262626] bg-[#0a0a0a]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="text-lg font-semibold tracking-tight text-[#ededed] transition-opacity hover:opacity-80"
        >
          {profile.logo}
          <span className="text-[#22d3ee]">.</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`text-sm transition-colors ${
                  isActive
                    ? "text-[#22d3ee]"
                    : "text-[#a1a1a1] hover:text-[#ededed]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={profile.cvPath}
            download="Abdelrahman-Mamdouh-CV.pdf"
            className="inline-flex items-center gap-2 rounded-[10px] border border-[#262626] bg-[#141414] px-3.5 py-2 text-sm font-medium text-[#ededed] transition-colors hover:border-[#22d3ee] hover:text-[#22d3ee]"
          >
            <HiOutlineArrowDownTray className="h-4 w-4" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-[10px] border border-[#262626] bg-[#141414] p-2 text-[#ededed] transition-colors hover:border-[#22d3ee] md:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? (
              <HiOutlineX className="h-5 w-5" aria-hidden="true" />
            ) : (
              <HiOutlineMenu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-[#262626] bg-[#0a0a0a]/95 px-4 py-4 md:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-3">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-[10px] px-3 py-2 text-sm transition-colors ${
                      isActive
                        ? "bg-[#141414] text-[#22d3ee]"
                        : "text-[#a1a1a1] hover:bg-[#141414] hover:text-[#ededed]"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
