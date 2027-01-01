"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Arrow } from "@/components/ui/Button";
import { serviceGroups } from "./links";

const linkClass =
  "group/link relative flex h-11 cursor-pointer items-center gap-1 px-4 text-[15px] font-medium text-ivory over-light:text-ink";

function Underline({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden
      className={`absolute inset-x-4 bottom-1.5 h-[2px] origin-left rounded-full bg-accent-soft transition-transform duration-300 ease-out-soft over-light:bg-accent group-hover/link:scale-x-100 ${
        active ? "scale-x-100" : "scale-x-0"
      }`}
    />
  );
}

function TopLink({ href, pathname, children }: { href: string; pathname: string; children: ReactNode }) {
  const active = pathname === href;
  return (
    <Link href={href} aria-current={active ? "page" : undefined} className={linkClass}>
      {children}
      <Underline active={active} />
    </Link>
  );
}

/** The panel hangs from the middle of the header, not from its button, so it fits on every wide screen. */
function ServicesMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (root.current?.contains(document.activeElement)) button.current?.focus();
      setOpen(false);
    };
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={root}
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={(e) => {
          // A mouse has already opened it by hovering; touch and keyboard switch it.
          const byMouse = (e.nativeEvent as PointerEvent).pointerType === "mouse";
          setOpen((v) => byMouse || !v);
        }}
        className={linkClass}
      >
        Services
        <ChevronDown
          aria-hidden
          size={15}
          className={`transition-transform duration-300 ease-out-soft ${open ? "rotate-180" : ""}`}
        />
        <Underline active={open || pathname.startsWith("/services")} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id="services-menu"
            initial={{ opacity: 0, y: -8, clipPath: "inset(0% -10% 100% -10%)" }}
            animate={{ opacity: 1, y: 0, clipPath: "inset(0% -10% -20% -10%)" }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.18 } }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-full left-1/2 w-[min(1160px,calc(100vw-48px))] -translate-x-1/2 pt-2"
          >
            <div className="overflow-hidden round-24 border border-white/12 bg-navy-deep text-ivory shadow-[0_30px_60px_-20px_rgb(5_9_14/0.85)]">
              <div className="grid grid-cols-4 divide-x divide-white/10 px-2 py-5">
                {serviceGroups.map((g) => (
                  <section key={g.href} aria-label={g.name} className="px-3">
                    <Link href={g.href} onClick={() => setOpen(false)} className="group/group block px-3 pb-3">
                      <span className="flex items-center gap-1.5 font-serif text-[21px] leading-tight transition-colors duration-150 group-hover/group:text-accent-soft">
                        {g.name}
                      </span>
                      <span className="mt-1.5 block text-[13px] leading-snug text-ivory/65">{g.line}</span>
                    </Link>
                    <ul>
                      {g.links.map((l) => (
                        <li key={l.href}>
                          <Link
                            href={l.href}
                            aria-current={pathname === l.href ? "page" : undefined}
                            onClick={() => setOpen(false)}
                            className="group/item block round-12 px-3 py-2.5 transition-colors duration-150 hover:bg-white/7 aria-[current=page]:bg-white/7"
                          >
                            <span className="block text-[15px] leading-snug font-semibold transition-colors duration-150 group-hover/item:text-accent-soft">
                              {l.name}
                            </span>
                            <span className="mt-0.5 block text-[13px] leading-snug text-ivory/65">{l.covers}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
              <div className="flex items-center justify-between border-t border-white/10 bg-white/3 px-8 py-4 text-[14px]">
                <span className="text-ivory/65">Four groups, ten services, one connected engine.</span>
                <Link
                  href="/services"
                  aria-current={pathname === "/services" ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className="group inline-flex items-center gap-2 font-semibold transition-colors duration-150 hover:text-accent-soft"
                >
                  All Services <Arrow />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Links in the middle of the header, shown only at the top of a page on wide screens. */
export function TopNav({ pathname, shown }: { pathname: string; shown: boolean }) {
  return (
    <motion.nav
      aria-label="Main"
      inert={!shown}
      initial={false}
      animate={{ opacity: shown ? 1 : 0, y: shown ? 0 : -18 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-auto absolute top-[18px] left-1/2 hidden -translate-x-1/2 lg:flex"
    >
      <TopLink href="/" pathname={pathname}>
        Home
      </TopLink>
      <TopLink href="/about" pathname={pathname}>
        About
      </TopLink>
      {/* Remounted when hidden, so it never comes back already open. */}
      <ServicesMenu key={String(shown)} pathname={pathname} />
    </motion.nav>
  );
}
