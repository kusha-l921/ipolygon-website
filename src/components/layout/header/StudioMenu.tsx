"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { company } from "@/data/siteContent";
import { usePrefersStill } from "@/hooks/usePrefersStill";
import { pictures } from "@/lib/media";
import { menuKeyFor, menuLinks, office, serviceLinks, type MenuKey } from "./links";

const ease = [0.22, 1, 0.36, 1] as const;

function Details({ className = "" }: { className?: string }) {
  const line = "transition-colors duration-200 hover:text-accent-soft";
  return (
    <address className={`space-y-1.5 text-[15px] text-[#FAF9F6]/70 not-italic ${className}`}>
      <p>
        <a href={`mailto:${company.email}`} className={line}>
          {company.email}
        </a>
      </p>
      <p>
        <a href={company.phoneHref} className={line}>
          {company.phone}
        </a>
      </p>
      <p>{office}</p>
    </address>
  );
}

/** Full-screen menu. The logo and the close button above it belong to the header. */
export function StudioMenu({ pathname, onPick }: { pathname: string; onPick: (href: string) => void }) {
  const still = usePrefersStill();
  const [preview, setPreview] = useState<MenuKey>(() => menuKeyFor(pathname));
  const current = menuKeyFor(pathname);
  const shown = menuLinks.find((l) => l.key === preview)!;
  const closed = still ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" };
  const opened = still ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" };
  const rise = (i: number) => ({
    initial: { opacity: 0, y: 44 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay: 0.14 + i * 0.06, ease },
  });

  return (
    <motion.div
      id="studio-menu"
      initial={closed}
      animate={opened}
      exit={closed}
      transition={{ duration: 0.65, ease }}
      data-lenis-prevent
      className="fixed inset-0 z-40 on-dark overflow-x-hidden overflow-y-auto bg-[#161F29] text-[#FAF9F6]"
    >
      <div className="mx-auto grid min-h-full max-w-[1480px] content-center gap-x-12 px-6 pt-28 pb-10 lg:grid-cols-12 lg:px-10 lg:pt-24">
        <nav aria-label="Menu" className="self-center lg:col-span-7">
          <ul className="space-y-3 lg:space-y-[clamp(0.25rem,1.6vh,1.25rem)]">
            {menuLinks.map((l, i) => (
              <motion.li key={l.key} {...rise(i)} onPointerEnter={() => setPreview(l.key)} onFocus={() => setPreview(l.key)}>
                <Link
                  href={l.href}
                  aria-current={pathname === l.href ? "page" : undefined}
                  onClick={() => onPick(l.href)}
                  className="group/big flex w-fit items-baseline gap-4 lg:gap-7"
                >
                  <span className="w-6 shrink-0 font-mono text-[12px] text-[#FAF9F6]/55">0{i + 1}</span>
                  <span className="grid font-serif text-[clamp(2.6rem,min(6vw,10.5vh),5.6rem)] leading-[1.12] tracking-[-0.03em] transition-transform duration-500 ease-out-soft group-hover/big:translate-x-4">
                    <span
                      className={`col-start-1 row-start-1 transition-opacity duration-300 group-hover/big:opacity-0 ${
                        l.key === current ? "opacity-0" : ""
                      }`}
                    >
                      {l.name}
                    </span>
                    <em
                      aria-hidden
                      className={`col-start-1 row-start-1 text-accent-soft transition-opacity duration-300 group-hover/big:opacity-100 ${
                        l.key === current ? "" : "opacity-0"
                      }`}
                    >
                      {l.name}
                    </em>
                  </span>
                </Link>
                {l.key === "services" && (
                  <ul className="mt-1 flex flex-col gap-x-7 pl-10 sm:flex-row sm:flex-wrap lg:mt-2 lg:pl-[3.25rem]">
                    {serviceLinks.map((s) => (
                      <li key={s.href}>
                        <Link
                          href={s.href}
                          aria-current={pathname === s.href ? "page" : undefined}
                          onClick={() => onPick(s.href)}
                          className="group/sub flex items-center py-2 text-[17px] text-[#FAF9F6]/70 transition-colors duration-200 hover:text-accent-soft aria-[current=page]:text-accent-soft"
                        >
                          <span className="transition-transform duration-300 ease-out-soft group-hover/sub:translate-x-1.5">
                            {s.name}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.li>
            ))}
          </ul>
          <motion.div {...rise(4)} className="mt-9 border-t border-white/10 pt-6 lg:hidden">
            <Details />
          </motion.div>
        </nav>

        <motion.div {...rise(3)} className="hidden self-center lg:col-span-5 lg:block">
          <div className="relative h-[min(40vh,400px)] overflow-hidden rounded-[20px] bg-navy">
            {/* All four stay loaded, so changing between them never flashes. */}
            {menuLinks.map((l) => (
              <motion.div
                key={l.key}
                initial={false}
                animate={{ opacity: l.key === preview ? 1 : 0, scale: l.key === preview ? 1 : 1.05 }}
                transition={{ duration: 0.6, ease }}
                className="absolute inset-0"
              >
                <Image
                  src={pictures[l.picture]}
                  alt=""
                  fill
                  loading="eager"
                  sizes="(min-width: 1024px) 40vw, 1px"
                  className="object-cover"
                />
              </motion.div>
            ))}
          </div>
          <div className="mt-6 h-[4.4rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={shown.key}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease }}
                className="font-serif text-[23px] leading-[1.35]"
              >
                {shown.lines[0]}
                <br />
                {shown.lines[1]}
              </motion.p>
            </AnimatePresence>
          </div>
          <Details className="mt-6 border-t border-white/10 pt-6" />
        </motion.div>
      </div>
    </motion.div>
  );
}
