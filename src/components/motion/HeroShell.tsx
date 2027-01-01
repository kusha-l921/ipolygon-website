"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll } from "framer-motion";
import { useScrub } from "@/hooks/useScrub";

const square = "inset(0px 0px 0px 0px round 0px 0px 0px 0px)";
const rounded = "inset(0px 0px 0px 0px round 0px 0px 36px 36px)";

/** Opening section with a moving backdrop. On scroll its corners round off and it eases back while the text lifts away. */
export function HeroShell({
  backdrop,
  children,
  className = "",
  under = "bg-paper",
  light = false,
  part,
  tall = false,
}: {
  /** Picture or film behind the words. Without it, the section is plain. */
  backdrop?: ReactNode;
  children: ReactNode;
  className?: string;
  /** Colour of the section below, seen behind the rounded corners. */
  under?: string;
  light?: boolean;
  /** Name shown in the header while this section is on screen. */
  part?: string;
  /** For a section that can be taller than the screen: it starts to leave once its end is in view. */
  tall?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: [tall ? "end end" : "start start", "end start"] });
  const clipPath = useScrub(scrollYProgress, [0, 0.25], [square, rounded], square);
  const scale = useScrub(scrollYProgress, [0, 0.6], [1, 0.97], 1);
  const backY = useScrub(scrollYProgress, [0, 1], ["0%", "14%"], "0%");
  const backScale = useScrub(scrollYProgress, [0, 1], [1.02, 1.12], 1.02);
  const textY = useScrub(scrollYProgress, [0, 1], [0, -120], 0);
  const textOpacity = useScrub(scrollYProgress, [0.1, 0.72], [1, 0], 1);

  return (
    <section ref={ref} data-page-top={light ? "light" : "dark"} data-part={part} className={under}>
      <motion.div
        style={{ clipPath, scale }}
        className={`relative origin-bottom overflow-hidden ${light ? "bg-paper text-ink" : "on-dark bg-navy-deep text-cream"} ${className}`}
      >
        {backdrop && (
          <motion.div style={{ y: backY, scale: backScale }} className="absolute inset-0">
            {backdrop}
          </motion.div>
        )}
        <motion.div style={{ y: textY, opacity: textOpacity }} className="relative w-full">
          {children}
        </motion.div>
      </motion.div>
    </section>
  );
}
