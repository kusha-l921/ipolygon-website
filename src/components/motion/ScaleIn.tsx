"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll } from "framer-motion";
import { useScrub } from "@/hooks/useScrub";

/** Card that opens up to full size as it scrolls into place. */
export function ScaleIn({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 35%"] });
  const scale = useScrub(scrollYProgress, [0, 1], [0.95, 1], 1);
  const opacity = useScrub(scrollYProgress, [0, 0.6], [0.55, 1], 1);

  return (
    <div ref={ref}>
      <motion.div style={{ scale, opacity }} className={className}>
        {children}
      </motion.div>
    </div>
  );
}
