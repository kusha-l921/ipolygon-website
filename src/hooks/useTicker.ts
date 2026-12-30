"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { usePrefersStill } from "@/hooks/usePrefersStill";

/** Counts 0 to `last` over and over while its element is on screen. Holds at `last` for reduced motion. */
export function useTicker(last: number, pace = 1600) {
  const ref = useRef<HTMLDivElement>(null);
  const onScreen = useInView(ref);
  const reduced = usePrefersStill();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!onScreen || reduced) return;
    const timer = setInterval(() => setTick((t) => (t >= last ? 0 : t + 1)), pace);
    return () => clearInterval(timer);
  }, [onScreen, reduced, last, pace]);

  return [ref, reduced ? last : tick] as const;
}
