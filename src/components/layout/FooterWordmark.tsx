"use client";

import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { useScrub } from "@/hooks/useScrub";

/** Rises into place at the end of the page, with room for every letter's tail. */
export function FooterWordmark() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useScrub(scrollYProgress, [0, 1], [40, 0], 0);

  return (
    <div ref={ref} aria-hidden className="mt-4 px-4 pb-6 sm:px-8 sm:pb-10">
      <motion.div
        style={{ y }}
        className="text-center font-serif text-[clamp(4.5rem,17vw,15rem)] leading-[1.15] tracking-[-0.04em] whitespace-nowrap text-navy select-none"
      >
        <span className="text-accent-bright">i</span>Polygon
      </motion.div>
    </div>
  );
}
