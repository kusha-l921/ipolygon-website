"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useSpring } from "framer-motion";
import { useLenis } from "lenis/react";
import { usePrefersStill } from "@/hooks/usePrefersStill";
import { Arrow } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { pageName } from "./header/links";
import { StudioMenu } from "./header/StudioMenu";
import { TopNav } from "./header/TopNav";
import { useHeaderScroll, useHomePart } from "./header/useHeaderState";

const morph = { duration: 0.6, ease: [0.22, 1, 0.36, 1] } as const;

/** Two lines that turn into a cross. */
function Lines({ open }: { open: boolean }) {
  const line = "absolute left-0 h-[1.5px] w-5 rounded-full bg-current transition-transform duration-500 ease-out-soft";
  return (
    <span aria-hidden className="relative block h-2.5 w-5">
      <span className={`${line} top-0 ${open ? "translate-y-[4.25px] rotate-45" : ""}`} />
      <span className={`${line} bottom-0 ${open ? "-translate-y-[4.25px] -rotate-45" : ""}`} />
    </span>
  );
}

/** Dot and the name of what is on screen. The longest name keeps the width steady. */
function WhereAmI({ label, widest }: { label: string; widest: string }) {
  return (
    <div className="hidden items-center gap-2.5 pr-3 pl-4 text-[14px] text-[#FAF9F6]/70 md:flex">
      <span aria-hidden className="size-1.5 rounded-full bg-accent-soft" />
      <span className="grid whitespace-nowrap">
        <span aria-hidden className="invisible col-start-1 row-start-1">
          {widest}
        </span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={label}
            initial={{ opacity: 0, y: 7 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -7 }}
            transition={{ duration: 0.2 }}
            className="col-start-1 row-start-1"
          >
            {label}
          </motion.span>
        </AnimatePresence>
      </span>
    </div>
  );
}

/**
 * At the top of a page: logo, links and one button on the bare picture.
 * After 80px: a logo in one corner, a control in the other, and a reading line along the top edge.
 */
export function Navbar() {
  const pathname = usePathname();
  const lenis = useLenis();
  const still = usePrefersStill();
  const { scrolled, dark, scrollYProgress } = useHeaderScroll(pathname);
  const part = useHomePart(pathname);
  const smooth = useSpring(scrollYProgress, { stiffness: 160, damping: 32, restDelta: 0.0005 });

  // The menu belongs to the page it was opened on, so arriving anywhere else closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  if (openOn !== null && openOn !== pathname) setOpenOn(null);
  const open = openOn === pathname;
  const corner = scrolled || open;

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const behind = [document.getElementById("main"), document.querySelector("footer")];
    behind.forEach((el) => el?.setAttribute("inert", ""));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenOn(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      behind.forEach((el) => el?.removeAttribute("inert"));
      window.removeEventListener("keydown", onKey);
    };
  }, [open, lenis]);

  /** Links to the page already on screen close the menu and glide to their place. */
  function pick(href: string) {
    const [path, hash] = href.split("#");
    if (!open || path !== pathname) return;
    setOpenOn(null);
    window.setTimeout(() => lenis?.scrollTo((hash && document.getElementById(hash)) || 0, { force: true }), 60);
  }

  const whiteLogo = open || (scrolled && dark);
  const home = pathname === "/";

  return (
    <>
      <motion.div
        aria-hidden
        style={{ scaleX: still ? scrollYProgress : smooth }}
        className={`pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left transition-[opacity,background-color] duration-300 ${
          dark ? "bg-accent-soft" : "bg-accent"
        } ${scrolled && !open ? "" : "opacity-0"}`}
      />

      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 h-20 px-4 sm:px-6 lg:px-10">
        {/* Soft shade that keeps the bare links readable on any picture. */}
        <div
          aria-hidden
          className={`absolute inset-x-0 top-0 h-32 bg-linear-to-b from-navy-deep/65 to-navy-deep/0 transition-opacity duration-500 over-light:from-cream/80 over-light:to-cream/0 ${
            corner ? "opacity-0" : ""
          }`}
        />

        <motion.div
          initial={false}
          animate={{ y: corner ? -4 : 0 }}
          transition={morph}
          className="relative flex h-full items-center justify-between"
        >
          <Link
            href="/"
            onClick={() => pick("/")}
            className="pointer-events-auto relative -ml-1 flex h-12 shrink-0 items-center px-3.5 max-[359px]:px-2.5 sm:h-13 sm:px-4 lg:-ml-4"
          >
            <span
              aria-hidden
              className={`absolute inset-0 rounded-full border backdrop-blur-md transition-[opacity,transform] duration-500 ease-out-soft ${
                dark ? "border-white/10 bg-[#161F29]/75" : "border-navy-deep/10 bg-[#FAF9F6]/80"
              } ${scrolled && !open ? "" : "scale-90 opacity-0"}`}
            />
            <span className="relative grid">
              <Logo
                tone="white"
                className={`col-start-1 row-start-1 h-6 transition-opacity duration-300 sm:h-7 ${
                  corner ? (whiteLogo ? "" : "opacity-0") : "over-light:opacity-0"
                }`}
              />
              <Logo
                tone="black"
                decorative
                className={`col-start-1 row-start-1 h-6 transition-opacity duration-300 sm:h-7 ${
                  corner ? (whiteLogo ? "opacity-0" : "") : "opacity-0 over-light:opacity-100"
                }`}
              />
            </span>
          </Link>

          <div className="pointer-events-auto relative -mr-1 flex items-center p-1.5 lg:-mr-1.5">
            <motion.span
              aria-hidden
              initial={false}
              animate={{
                opacity: corner ? 1 : 0,
                clipPath: corner ? "inset(0% 0% 0% 0% round 999px)" : "inset(0% 0% 0% 100% round 999px)",
              }}
              transition={morph}
              className="absolute inset-0 rounded-full border border-white/10 bg-[#161F29]/92 backdrop-blur-md"
            />
            <div
              className={`relative flex items-center transition-[opacity,transform,visibility] duration-500 ease-out-soft ${
                corner ? "" : "lg:pointer-events-none lg:invisible lg:translate-x-3.5 lg:opacity-0"
              }`}
            >
              <div className={corner ? "" : "max-lg:hidden"}>
                <WhereAmI label={home ? part : pageName(pathname)} widest={home ? "Approach" : pageName(pathname)} />
              </div>
              <button
                type="button"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="studio-menu"
                onClick={() => setOpenOn(open ? null : pathname)}
                className={`mr-1 flex h-11 cursor-pointer items-center gap-3 rounded-full px-3 text-[15px] font-medium transition-[background-color,color,scale] duration-300 active:scale-95 sm:px-4 ${
                  corner ? "text-[#FAF9F6] hover:bg-white/10" : "text-[#FAF9F6] over-light:text-navy-deep"
                }`}
              >
                <span aria-hidden className="hidden sm:grid">
                  <span className={`col-start-1 row-start-1 transition-opacity duration-300 ${open ? "opacity-0" : ""}`}>
                    Menu
                  </span>
                  <span className={`col-start-1 row-start-1 transition-opacity duration-300 ${open ? "" : "opacity-0"}`}>
                    Close
                  </span>
                </span>
                <Lines open={open} />
              </button>
            </div>
            <Link
              href="/contact"
              onClick={() => pick("/contact")}
              className="group relative inline-flex h-11 items-center gap-2 rounded-full bg-accent px-4 text-[14px] font-medium whitespace-nowrap text-[#FAF9F6] transition-colors duration-200 hover:bg-accent-hover sm:px-5 sm:text-[15px]"
            >
              Contact Us
              <span className="max-[359px]:hidden">
                <Arrow />
              </span>
            </Link>
          </div>
        </motion.div>

        <TopNav pathname={pathname} shown={!corner} />
      </header>

      <AnimatePresence>{open && <StudioMenu key="menu" pathname={pathname} onPick={pick} />}</AnimatePresence>
    </>
  );
}
