"use client";

import { Fragment, useEffect, useRef } from "react";
import { animate, useInView } from "framer-motion";
import { useEditMode } from "@/components/studio/EditMode";

/**
 * Heading that rises line by line from behind a mask. Words are masked one by one,
 * then timed by the line they landed on, so it is right at every screen width.
 */
export function MaskedHeading({
  text,
  tint = "",
  as: Tag = "h2",
  className = "",
}: {
  text: string;
  /** Words of `text` shown in the second tone. Ignored when `text` does not contain them. */
  tint?: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
}) {
  // "\n" in the text starts a new line.
  const words = text
    .split("\n")
    .flatMap((line, l) => line.split(" ").map((word, w) => ({ word, newLine: l > 0 && w === 0 })));
  const tinted = tint.split(/\s+/).filter(Boolean);
  const tintFrom = tinted.length ? words.findLastIndex((_, at) => tinted.every((w, i) => w === words[at + i]?.word)) : -1;
  const isTinted = (i: number) => tintFrom >= 0 && i >= tintFrom && i < tintFrom + tinted.length;
  const editing = useEditMode();
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -5% 0px" });

  useEffect(() => {
    if (!inView || editing || !ref.current) return;
    let line = -1;
    let lineTop = -Infinity;
    const running = Array.from(ref.current.querySelectorAll<HTMLElement>("[data-reveal]")).map((word) => {
      const top = word.parentElement!.offsetTop;
      if (top > lineTop + 4) {
        line += 1;
        lineTop = top;
      }
      return animate(
        word,
        { y: ["100%", "0%"], opacity: [0, 1] },
        { duration: 0.85, delay: line * 0.1, ease: [0.22, 1, 0.36, 1] },
      );
    });
    return () => running.forEach((r) => r.complete());
  }, [inView, editing]);

  return (
    <Tag ref={ref} className={`display ${className}`}>
      {words.map(({ word, newLine }, i) => (
        <Fragment key={i}>
          {newLine ? <br /> : i > 0 && " "}
          <span className={`word-mask ${isTinted(i) ? "tint" : ""}`}>
            <span
              data-reveal
              className="inline-block"
              style={editing ? undefined : { opacity: 0, transform: "translateY(100%)" }}
            >
              {word}
            </span>
          </span>
        </Fragment>
      ))}
    </Tag>
  );
}
