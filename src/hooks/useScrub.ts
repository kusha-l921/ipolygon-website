"use client";

import { useTransform, type MotionValue } from "framer-motion";
import { usePrefersStill } from "@/hooks/usePrefersStill";

/** Ties a style to scroll progress. People who ask for less motion get the resting value. */
export function useScrub<T extends number | string>(
  progress: MotionValue<number>,
  input: number[],
  output: T[],
  rest: T,
) {
  const reduced = usePrefersStill();
  return useTransform(progress, input, reduced ? output.map(() => rest) : output);
}
