"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { company } from "@/data/siteContent";
import { usePrefersStill } from "@/hooks/usePrefersStill";
import { menuKeyFor, menuLinks, office, serviceGroups, type MenuKey } from "./links";
import { MenuVisual } from "./MenuVisual";

const ease = [0.22, 1, 0.36, 1] as const;

function Details({ className = "" }: { className?: string }) {
  const line = "transition-colors duration-200 hover:text-accent-soft";
  return (
    <address className={`space-y-1.5 text-[15px] text-ivory/70 not-italic ${className}`}>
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

type Pick = { pathname: string; onPick: (href: string) => void };

const serviceLink =
  "block w-fit text-ivory/75 transition-colors duration-200 hover:text-accent-soft aria-[current=page]:text-accent-soft";

/** Phones and tablets: the four groups under "Services", one open at a time. */
function FoldedServices({ pathname, onPick }: Pick) {
  const [open, setOpen] = useState(() => serviceGroups.findIndex((g) => g.links.some((l) => l.href === pathname)));
  return (
    <ul className="mt-2 ml-10 divide-y divide-white/10 border-y border-white/10 lg:hidden">
      {serviceGroups.map((g, i) => (
        <li key={g.href}>
          <button
            type="button"
            aria-expanded={i === open}
            aria-controls={`menu-group-${i}`}
            onClick={() => setOpen(i === open ? -1 : i)}
            className="flex h-12 w-full cursor-pointer items-center justify-between text-left text-[17px] font-medium"
          >
            {g.name}
            <Plus aria-hidden size={18} className={`text-accent-soft transition-transform duration-300 ${i === open ? "rotate-45" : ""}`} />
          </button>
          <div
            id={`menu-group-${i}`}
            inert={i !== open}
            className={`grid transition-[grid-template-rows] duration-300 ease-out-soft ${i === open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
          >
            <ul className="overflow-hidden">
              {g.links.map((l) => (
                <li key={l.href} className="last:pb-3">
                  <Link
                    href={l.href}
                    aria-current={pathname === l.href ? "page" : undefined}
                    onClick={() => onPick(l.href)}
                    className={`${serviceLink} py-2 text-[16px]`}
                  >
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Wide screens: all ten services in four columns along the bottom. */
function ServiceColumns({ pathname, onPick }: Pick) {
  return (
    <div className="mt-[clamp(1.25rem,4.5vh,3rem)] hidden grid-cols-4 gap-x-8 border-t border-white/12 pt-6 lg:grid">
      {serviceGroups.map((g) => (
        <section key={g.href} aria-label={g.name}>
          <Link href={g.href} onClick={() => onPick(g.href)} className="font-serif text-[21px] transition-colors duration-200 hover:text-accent-soft">
            {g.name}
          </Link>
          <ul className="mt-2">
            {g.links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={pathname === l.href ? "page" : undefined}
                  onClick={() => onPick(l.href)}
                  className={`${serviceLink} py-1 text-[15px]`}
                >
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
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
      className="fixed inset-0 z-40 on-dark overflow-x-hidden overflow-y-auto bg-navy-deep text-ivory"
    >
      <div className="mx-auto grid min-h-full max-w-[1480px] content-center gap-x-12 px-6 pt-28 pb-10 lg:grid-cols-12 lg:px-10 lg:pt-24 lg:pb-8">
        <nav aria-label="Menu" className="self-center lg:col-span-7">
          <ul className="space-y-3 lg:space-y-[clamp(0rem,0.8vh,0.75rem)]">
            {menuLinks.map((l, i) => (
              <motion.li key={l.key} {...rise(i)} onPointerEnter={() => setPreview(l.key)} onFocus={() => setPreview(l.key)}>
                <Link
                  href={l.href}
                  aria-current={pathname === l.href ? "page" : undefined}
                  onClick={() => onPick(l.href)}
                  className="group/big flex w-fit items-baseline gap-4 lg:gap-7"
                >
                  <span className="w-6 shrink-0 font-mono text-[12px] text-ivory/55">0{i + 1}</span>
                  <span className="grid font-serif text-[clamp(2.6rem,min(5.4vw,8.4vh),5rem)] leading-[1.12] tracking-[-0.03em] transition-transform duration-500 ease-out-soft group-hover/big:translate-x-4">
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
                {l.key === "services" && <FoldedServices pathname={pathname} onPick={onPick} />}
              </motion.li>
            ))}
          </ul>
          <motion.div {...rise(4)} className="mt-9 border-t border-white/10 pt-6 lg:hidden">
            <Details />
          </motion.div>
        </nav>

        <motion.div {...rise(3)} className="hidden self-center lg:col-span-5 lg:block">
          <div className="relative h-[min(28vh,320px)] overflow-hidden round-20 border border-white/12 bg-[radial-gradient(rgb(255_255_255/0.13)_1px,transparent_1.2px)] bg-size-[20px_20px]">
            {/* All four stay loaded, so changing between them never flashes. */}
            {menuLinks.map((l) => (
              <motion.div
                key={l.key}
                initial={false}
                animate={{ opacity: l.key === preview ? 1 : 0, scale: l.key === preview ? 1 : 1.05 }}
                transition={{ duration: 0.6, ease }}
                className="absolute inset-0"
              >
                <MenuVisual page={l.key} />
              </motion.div>
            ))}
          </div>
          <div className="mt-5 h-[4.4rem]">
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
          <Details className="mt-4" />
        </motion.div>
        <motion.div {...rise(4)} className="lg:col-span-12">
          <ServiceColumns pathname={pathname} onPick={onPick} />
        </motion.div>
      </div>
    </motion.div>
  );
}
