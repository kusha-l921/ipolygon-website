"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { ChevronDown, Menu, X } from "lucide-react";
import { services } from "@/data/siteContent";
import { Arrow, ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";

const serviceLinks = [
  { href: "/services", name: "All Services" },
  ...services.map((s) => ({ href: s.href, name: s.name })),
];

export function Navbar() {
  const pathname = usePathname();
  const lenis = useLenis();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    lenis?.stop();
    const wide = window.matchMedia("(min-width: 1024px)");
    const close = () => setMenuOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      menuButton.current?.focus();
    };
    wide.addEventListener("change", close);
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      wide.removeEventListener("change", close);
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, lenis]);

  const linkClass = (active: boolean) =>
    `rounded-full px-4 py-2 text-[15px] text-ink transition-colors duration-200 hover:bg-cream hover:text-accent ${active ? "font-semibold" : "font-medium"}`;
  const current = (href: string) => (pathname === href ? ("page" as const) : undefined);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-4 z-50 px-4 sm:px-6">
        <div className="relative flex items-center justify-between lg:justify-center">
          <div className="pointer-events-auto flex h-13 items-center gap-1 rounded-full border border-line bg-paper/92 pr-1.5 pl-5 shadow-[0_10px_30px_-14px_rgba(22,31,41,0.35)] backdrop-blur-md lg:gap-5 lg:pr-2.5">
            <Link href="/" onClick={() => setMenuOpen(false)}>
              <Logo tone="black" className="h-7 sm:h-8" />
            </Link>

            <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
              <Link href="/" aria-current={current("/")} className={linkClass(pathname === "/")}>
                Home
              </Link>
              <Link href="/about" aria-current={current("/about")} className={linkClass(pathname === "/about")}>
                About
              </Link>
              <div
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) setServicesOpen(false);
                }}
                onKeyDown={(e) => {
                  if (e.key !== "Escape") return;
                  setServicesOpen(false);
                  servicesButton.current?.focus();
                }}
              >
                <button
                  ref={servicesButton}
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-controls="services-menu"
                  onClick={() => setServicesOpen(true)}
                  className={`flex cursor-pointer items-center gap-1 ${linkClass(pathname.startsWith("/services"))}`}
                >
                  Services
                  <ChevronDown
                    aria-hidden
                    size={15}
                    className={`transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      id="services-menu"
                      key="services-menu"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18 }}
                      className="absolute top-full left-1/2 -ml-[140px] w-[280px] pt-3"
                    >
                      <ul className="rounded-[20px] border border-line bg-paper p-2 text-ink shadow-[0_16px_40px_-16px_rgba(22,31,41,0.25)]">
                        {serviceLinks.map((l) => (
                          <li key={l.href}>
                            <Link
                              href={l.href}
                              aria-current={current(l.href)}
                              onClick={() => setServicesOpen(false)}
                              className="block rounded-[13px] px-3.5 py-2.5 text-[15px] font-medium transition-colors hover:bg-cream hover:text-accent aria-[current=page]:text-accent"
                            >
                              {l.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <Link href="/contact" aria-current={current("/contact")} className={linkClass(pathname === "/contact")}>
                Contact
              </Link>
            </nav>

            <button
              ref={menuButton}
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((v) => !v)}
              className="grid size-11 cursor-pointer place-items-center rounded-full text-ink lg:hidden"
            >
              {menuOpen ? <X aria-hidden size={22} /> : <Menu aria-hidden size={22} />}
            </button>
          </div>

          <Link
            href="/contact"
            className="group pointer-events-auto inline-flex h-13 items-center gap-2 rounded-full bg-accent px-5 text-[15px] font-medium text-cream shadow-[0_10px_30px_-14px_rgba(203,54,32,0.8)] transition-colors hover:bg-accent-hover lg:absolute lg:right-0 lg:px-6"
          >
            Contact Us <Arrow />
          </Link>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            data-lenis-prevent
            className="fixed inset-0 z-40 overflow-y-auto bg-paper px-5 pt-24 pb-10 sm:px-8 lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {[
                { href: "/", name: "Home" },
                { href: "/about", name: "About" },
                ...serviceLinks,
                { href: "/contact", name: "Contact" },
              ].map((l) => {
                const nested = l.href.startsWith("/services/");
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    aria-current={current(l.href)}
                    onClick={() => setMenuOpen(false)}
                    className={`aria-[current=page]:text-accent ${
                      nested ? "py-2.5 pl-5 text-[18px] text-muted" : "display py-3 text-[34px]"
                    }`}
                  >
                    {l.name}
                  </Link>
                );
              })}
            </nav>
            <div className="mt-8" onClick={() => setMenuOpen(false)}>
              <ButtonLink href="/contact">Contact Us</ButtonLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
