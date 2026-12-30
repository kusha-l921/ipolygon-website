"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { allServices, serviceLinks } from "./links";

const linkClass =
  "group/link relative flex h-11 cursor-pointer items-center gap-1 px-4 text-[15px] font-medium text-[#FAF9F6] over-light:text-navy-deep";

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
      className="relative"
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
            className="absolute top-full left-1/2 -ml-[170px] w-[340px] pt-2"
          >
            <ul className="rounded-[18px] border border-white/10 bg-[#161F29] p-2 text-[#FAF9F6] shadow-[0_24px_50px_-20px_rgb(10_15_20/0.7)]">
              {[allServices, ...serviceLinks].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={pathname === l.href ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className="group/item block rounded-[12px] px-4 py-3 transition-colors duration-200 hover:bg-white/6"
                  >
                    <span className="flex items-center gap-2.5 font-serif text-[19px] leading-tight">
                      {l.name}
                      <span
                        aria-hidden
                        className={`size-1.5 rounded-full bg-accent-soft transition-transform duration-300 ease-out-soft group-hover/item:scale-100 ${
                          pathname === l.href ? "" : "scale-0"
                        }`}
                      />
                    </span>
                    <span className="mt-1 block text-[14px] text-[#FAF9F6]/65">{l.note}</span>
                  </Link>
                </li>
              ))}
            </ul>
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
