"use client";

import { useEffect, useRef } from "react";
import { animate, useInView } from "framer-motion";
import { usePrefersStill } from "@/hooks/usePrefersStill";

const format = (n: number) => Math.round(n).toLocaleString("en-US");

/** The real number is in the page from the start; the count-up only decorates it. */
export function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = usePrefersStill();

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || reduced) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (n) => {
        el.textContent = format(n) + suffix;
      },
    });
    return () => {
      controls.stop();
      el.textContent = format(value) + suffix;
    };
  }, [inView, reduced, value, suffix]);

  return (
    <>
      <span className="sr-only">{format(value) + suffix}</span>
      <span ref={ref} aria-hidden className="tabular-nums">
        {format(value) + suffix}
      </span>
    </>
  );
}
