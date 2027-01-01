"use client";

import type { ReactNode } from "react";
import { motion, type Variants } from "framer-motion";
import { usePrefersStill } from "@/hooks/usePrefersStill";

/*
 * Parts for the diagrams on the inner pages. Each one is drawn on a sheet 420 wide: white panels standing in front
 * of a solid cobalt bar that reaches past both edges of the card. The parts arrive once, when the card is first seen.
 */

export const ink = "var(--color-ink)";
export const blue = "var(--color-accent)";
export const wash = "var(--color-accent-wash)";
export const paper = "var(--color-paper)";
export const grey = "var(--color-sand)";
export const quiet = "var(--color-muted)";
export const edge = "var(--color-edge)";
const mark = "/images/ipolygon-mark.webp";

const arrive = (delay: number): Variants => ({
  off: { opacity: 0, y: 20 },
  on: { opacity: 1, y: 0, transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] } },
});
const draw = (delay: number): Variants => ({
  off: { pathLength: 0, opacity: 0 },
  on: { pathLength: 1, opacity: 1, transition: { duration: 0.6, delay, ease: "easeOut", opacity: { duration: 0.01, delay } } },
});

/** The card with its bar. `about` says what the drawing shows, for people who cannot see it. */
export function Stage({ about, height = 370, bar, children }: { about: string; height?: number; bar?: [y: number, height: number]; children: ReactNode }) {
  const still = usePrefersStill();
  return (
    <div
      className="relative w-full round-24 border border-edge bg-card shadow-[0_28px_56px_-24px_rgb(15_23_42/0.2),0_10px_22px_-10px_rgb(0_56_232/0.1)]"
      style={{ aspectRatio: `420 / ${height}` }}
    >
      <div aria-hidden className="dots absolute inset-0 round-24 opacity-70" />
      <motion.svg
        viewBox={`0 0 420 ${height}`}
        role="img"
        aria-label={about}
        initial={still ? false : "off"}
        animate={still ? "on" : undefined}
        whileInView="on"
        viewport={{ once: true, amount: 0.3 }}
        className="absolute inset-0 size-full overflow-visible font-sans"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {bar && <rect x="-12" y={bar[0]} width="444" height={bar[1]} rx="12" fill={blue} />}
        {children}
      </motion.svg>
    </div>
  );
}

type Box = { x: number; y: number; w: number; h: number; r?: number; tilt?: number; delay?: number; fill?: string; stroke?: string; children?: ReactNode };

export function Sheet({ x, y, w, h, r = 14, tilt = 0, delay = 0, fill = "#fff", stroke = edge, children }: Box) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt} ${w / 2} ${h / 2})`}>
      <motion.g data-reveal variants={arrive(delay)} className="drop-shadow-[0_8px_12px_rgb(15_23_42/0.13)]">
        <rect width={w} height={h} rx={r} fill={fill} stroke={stroke} />
        {children}
      </motion.g>
    </g>
  );
}

type Text = { x: number; y: number; size?: number; fill?: string; middle?: boolean; serif?: boolean; light?: boolean; children: string };

export const Words = ({ x, y, size = 13, fill = ink, middle, serif, light, children }: Text) => (
  <text
    x={x}
    y={y}
    fontSize={size}
    fontWeight={serif ? undefined : light ? 450 : 600}
    fill={fill}
    textAnchor={middle ? "middle" : undefined}
    className={serif ? "font-serif" : undefined}
  >
    {children}
  </text>
);

/** Grey strips that stand in for text. */
export const Strips = ({ x, y, widths, gap = 13, fill = grey }: { x: number; y: number; widths: number[]; gap?: number; fill?: string }) =>
  widths.map((w, i) => <rect key={i} x={x} y={y + i * gap} width={w} height="6" rx="3" fill={fill} />);

export const Tick = ({ x, y, r = 9, fill = blue, line = "#fff" }: { x: number; y: number; r?: number; fill?: string; line?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 9})`}>
    <circle r="9" fill={fill} />
    <path d="m-3.8 .3 2.6 2.6 5-5.4" stroke={line} strokeWidth="2.1" fill="none" />
  </g>
);

export const Mark = ({ x, y, w }: { x: number; y: number; w: number }) => (
  <image href={mark} x={x - w / 2} y={y - w * 0.69} width={w} height={w * 1.38} />
);

/** A small line icon, drawn on a 16 by 16 grid. */
export const Icon = ({ x, y, d, size = 16, color = blue }: { x: number; y: number; d: string; size?: number; color?: string }) => (
  <path d={d} transform={`translate(${x} ${y}) scale(${size / 16})`} stroke={color} strokeWidth="1.6" fill="none" />
);

export const icons = {
  search: "M7 1.5a5.5 5.5 0 1 0 .01 0M11 11l3.5 3.5",
  spark: "M8 1.5Q9 7 14.5 8 9 9 8 14.5 7 9 1.5 8 7 7 8 1.5Z",
  bolt: "M9 1 3 9h4l-1 6 6-8H8Z",
  bell: "M4 11V7a4 4 0 0 1 8 0v4l1.5 1.5h-11ZM6.5 14.5h3",
  mail: "M1.5 3.5h13v9h-13ZM1.5 4.5 8 9l6.5-4.5",
  chat: "M2 2.5h12v8H7l-3 3v-3H2Z",
  screen: "M1.5 3h13v8.5h-13ZM5 14.5h6M7 5.5l3 1.8-3 1.8Z",
  page: "M3 1.5h10v13H3ZM5.5 5h5M5.5 8h5M5.5 11h3",
  person: "M8 2a2.8 2.8 0 1 0 .01 0M2.5 14.5c.5-3.6 2.6-5 5.5-5s5 1.4 5.5 5",
  paper: "M1.5 2.5h10v11h-10ZM11.5 6h3v7.5h-3M4 5.5h5M4 8.5h5M4 11h3",
  form: "M2.5 1.5h11v13h-11ZM5 5h6M5 8h6M5 11h3",
  repeat: "M3 6.5a5.5 5.5 0 0 1 10-1M13 2v3.5H9.5M13 9.5a5.5 5.5 0 0 1-10 1M3 14v-3.5h3.5",
};

/** A line that draws itself, then carries a point of light. `dashed` ones stay plain. */
export function Line({ d, delay = 0, color = blue, width = 2.2, pulse = true, order = 0 }: { d: string; delay?: number; color?: string; width?: number; pulse?: boolean; order?: number }) {
  const still = usePrefersStill();
  return (
    <g fill="none">
      <motion.path d={d} stroke={color} strokeWidth={width} variants={draw(delay)} />
      {pulse && !still && (
        <path
          d={d}
          pathLength={100}
          stroke="#a9c0ff"
          strokeWidth={width + 1}
          strokeDasharray="6 200"
          className="flow-light"
          style={{ animationDuration: "2.2s", animationDelay: `${delay + 0.6 + order * 0.4}s`, animationFillMode: "backwards" }}
        />
      )}
    </g>
  );
}

/** A bar that grows from its left end, or upwards from its foot. */
export const Grow = ({ x, y, w, h, up, r = 4, delay = 0, fill = blue }: { x: number; y: number; w: number; h: number; up?: boolean; r?: number; delay?: number; fill?: string }) => (
  <motion.rect
    x={x}
    y={y}
    width={w}
    height={h}
    rx={r}
    fill={fill}
    style={{ transformBox: "fill-box", originX: up ? 0.5 : 0, originY: up ? 1 : 0.5 }}
    variants={{
      off: up ? { scaleY: 0 } : { scaleX: 0 },
      on: { ...(up ? { scaleY: 1 } : { scaleX: 1 }), transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] } },
    }}
  />
);

/** Rings that spread out from a live point. */
export function Ring({ x, y, r, color = blue }: { x: number; y: number; r: number; color?: string }) {
  const still = usePrefersStill();
  return still ? null : <circle cx={x} cy={y} r={r} fill={color} className="pulse-ring" style={{ transformBox: "fill-box", transformOrigin: "center" }} />;
}
