"use client";

import { useReducedMotion, useTransform, type MotionValue } from "framer-motion";

/** Ties a style to scroll progress. People who ask for less motion get the resting value. */
export function useScrub<T extends number | string>(
  progress: MotionValue<number>,
  input: number[],
  output: T[],
  rest: T,
) {
  const reduced = useReducedMotion();
  return useTransform(progress, input, reduced ? output.map(() => rest) : output);
}
