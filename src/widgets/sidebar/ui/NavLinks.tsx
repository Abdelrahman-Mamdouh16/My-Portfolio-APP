"use client";

import { useEffect, useState } from "react";
import { navItems } from "@/shared/data";

export function NavLinks() {
  const [active, setActive] = useState<string>(navItems[0].id);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Page sections" className="hidden lg:block">
      <ul className="space-y-1">
        {navItems.map((item) => {
          const isActive = active === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "true" : undefined}
                className="group flex items-center gap-4 rounded py-2 outline-none transition focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                <span
                  aria-hidden="true"
                  className={`h-px transition-all duration-300 motion-reduce:transition-none ${
                    isActive
                      ? "w-16 bg-amber-300"
                      : "w-8 bg-slate-500 group-hover:w-16 group-hover:bg-slate-200"
                  }`}
                />
                <span
                  className={`text-xs font-bold uppercase tracking-[0.2em] transition ${
                    isActive ? "text-slate-100" : "text-slate-400 group-hover:text-slate-100"
                  }`}
                >
                  {item.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
