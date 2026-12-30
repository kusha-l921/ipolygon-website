"use client";

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { defaultTheme, resolveTheme, themeVariables, type Theme } from "@/lib/studio/theme";

/*
 * The colours being tried out. They live outside React so the preview, which Puck draws in its own frame,
 * follows every change at once.
 */
const COPY = "ipolygon-studio-theme";
let current: Theme = defaultTheme;
const listeners = new Set<() => void>();

const paint = (target: HTMLElement, theme: Theme) =>
  Object.entries(themeVariables(theme)).forEach(([name, value]) => target.style.setProperty(name, value));

export function setDraftTheme(theme: Theme) {
  current = theme;
  paint(document.documentElement, theme);
  try {
    localStorage.setItem(COPY, JSON.stringify(theme));
  } catch {
    // Private windows may refuse. The copy only saves a moment of the old colours on the next visit.
  }
  listeners.forEach((tell) => tell());
}

/** The last colours seen in this browser, shown while the saved ones are on their way. */
export function restoreDraftTheme() {
  try {
    const copy = localStorage.getItem(COPY);
    if (copy) setDraftTheme(resolveTheme(JSON.parse(copy)));
  } catch {
    // A broken copy is simply not used.
  }
}

export const useDraftTheme = () =>
  useSyncExternalStore(
    (tell) => {
      listeners.add(tell);
      return () => listeners.delete(tell);
    },
    () => current,
    () => defaultTheme,
  );

/** The page inside the preview frame. Colours go on this element and on the frame's own root. */
export function ThemeRoot({ children }: { children: ReactNode }) {
  const theme = useDraftTheme();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (ref.current) paint(ref.current.ownerDocument.documentElement, theme);
  }, [theme]);
  return (
    <div ref={ref} style={themeVariables(theme)} className="min-h-40 bg-paper font-sans text-ink">
      {children}
    </div>
  );
}
