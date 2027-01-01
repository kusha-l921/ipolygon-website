"use client";

import { useEffect, useState } from "react";
import { gtmGroups } from "@/lib/gtm-services";

/** Stays under the header while the four pillars scroll past, and marks the one on screen. */
export function PillarJump() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    for (const g of gtmGroups) {
      const section = document.getElementById(g.slug);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="GTM pillars" className="sticky top-[76px] z-30 px-3 editing:static">
      <ul className="mx-auto flex w-fit max-w-full gap-1 rounded-full border border-edge bg-card/95 p-1.5 shadow-[0_14px_30px_-16px_rgb(15_23_42/0.3)] backdrop-blur-md">
        {gtmGroups.map((g, i) => {
          const on = g.slug === active;
          return (
            <li key={g.key}>
              <a
                href={`#${g.slug}`}
                aria-current={on ? "true" : undefined}
                className={`flex h-10 items-center gap-2 rounded-full px-3 text-[13px] font-semibold whitespace-nowrap transition-colors duration-200 max-[379px]:px-2 max-[379px]:text-[12px] sm:px-5 sm:text-[14px] ${
                  on ? "bg-accent text-white" : "text-muted hover:text-accent"
                }`}
              >
                <span aria-hidden className={`font-mono text-[12px] font-normal max-sm:hidden ${on ? "text-white/80" : "text-accent"}`}>
                  0{i + 1}
                </span>
                {g.short}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
