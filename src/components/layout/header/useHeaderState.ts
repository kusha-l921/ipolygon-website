"use client";

import { useEffect, useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";

/** The part of the homepage each block of `main` belongs to, from top to bottom. */
const homeParts = ["Intro", "Services", "Impact", "Impact", "About", "Approach", "Approach"];

/** Where the middle of the corner logo sits on the screen. */
const LOGO = { x: 70, y: 36 };

function isDarkUnderLogo() {
  return [...document.querySelectorAll("#main .on-dark")].some((el) => {
    const r = el.getBoundingClientRect();
    return r.height > 0 && r.top <= LOGO.y && r.bottom > LOGO.y && r.left <= LOGO.x && r.right > LOGO.x;
  });
}

/** Whether the page has left its top, and whether the corner logo is over a dark section. */
export function useHeaderScroll(pathname: string) {
  const { scrollY, scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(true);

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 80);
    setDark(isDarkUnderLogo());
  });

  // A new page can start at the same scroll position as the last one, so look again.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setScrolled(window.scrollY > 80);
      setDark(isDarkUnderLogo());
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return { scrolled, dark, scrollYProgress };
}

/** Name of the homepage part in the middle of the screen. */
export function useHomePart(pathname: string) {
  const [part, setPart] = useState(homeParts[0]);

  useEffect(() => {
    if (pathname !== "/") return;
    // Pages visited earlier stay in the document, hidden, and take up no space.
    const blocks = [...document.querySelectorAll("#main > *")].filter((el) => el.getClientRects().length > 0);
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setPart(homeParts[blocks.indexOf(hit.target)] ?? homeParts[0]);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    blocks.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return part;
}
