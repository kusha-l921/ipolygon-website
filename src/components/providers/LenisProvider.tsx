"use client";

import "lenis/dist/lenis.css";
import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { MotionConfig } from "framer-motion";
import { usePrefersStill } from "@/hooks/usePrefersStill";
import { ReactLenis, useLenis } from "lenis/react";

function ScrollReset() {
  const pathname = usePathname();
  const lenis = useLenis();
  const previous = useRef(pathname);
  const isHistoryMove = useRef(false);

  useEffect(() => {
    const onPopState = () => {
      isHistoryMove.current = true;
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    // Back and forward keep the browser's own remembered position.
    if (!isHistoryMove.current) {
      const section = document.getElementById(window.location.hash.slice(1));
      lenis?.scrollTo(section ?? 0, { immediate: true, force: true });
    }
    isHistoryMove.current = false;
  }, [pathname, lenis]);

  return null;
}

export function LenisProvider({ children }: { children: ReactNode }) {
  const reduced = usePrefersStill();

  return (
    <ReactLenis root options={{ lerp: 0.085, smoothWheel: !reduced, anchors: true }}>
      <MotionConfig reducedMotion="user" transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.6 }}>
        <ScrollReset />
        {children}
      </MotionConfig>
    </ReactLenis>
  );
}
