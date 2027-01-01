"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { usePrefersStill } from "@/hooks/usePrefersStill";

/*
 * One line drawing per step of our approach, on a sheet of 300 by 250. The frame around them (ScrollStory) sizes
 * the sheet, and swaps one drawing for the next, so each one draws itself again when its step comes up.
 */

const ink = "var(--color-ink)";
const blue = "var(--color-accent)";
const wash = "var(--color-accent-wash)";
const edge = "#dce2ee";
const quiet = "#c3ccda";

const Sheet = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 300 250" aria-hidden className="absolute inset-0 size-full overflow-visible" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

function Card({ x, y, w, h, r = 10, children }: { x: number; y: number; w: number; h: number; r?: number; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`} className="drop-shadow-[0_5px_7px_rgb(15_23_42/0.1)]">
      <rect width={w} height={h} rx={r} fill="#fff" stroke={edge} />
      {children}
    </g>
  );
}

const Words = ({ x, y, size = 11.5, fill = ink, middle, children }: { x: number; y: number; size?: number; fill?: string; middle?: boolean; children: string }) => (
  <text x={x} y={y} fontSize={size} fontWeight="600" fill={fill} textAnchor={middle ? "middle" : undefined}>
    {children}
  </text>
);

const Tick = ({ x, y, r = 7, fill = blue, mark = "#fff" }: { x: number; y: number; r?: number; fill?: string; mark?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 7})`}>
    <circle r="7" fill={fill} />
    <path d="m-3 .2 2.1 2.1L3.1-2.1" stroke={mark} strokeWidth="1.7" fill="none" />
  </g>
);

/** A line that draws itself once. */
function Draw({ d, delay = 0, width = 2, time = 0.7 }: { d: string; delay?: number; width?: number; time?: number }) {
  const still = usePrefersStill();
  return (
    <motion.path
      d={d}
      fill="none"
      stroke={blue}
      strokeWidth={width}
      initial={still ? false : { pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: time, delay, ease: "easeOut" }}
    />
  );
}

const audits = [
  { name: "Buyer ICP", icon: "M11 9.5a3.2 3.2 0 1 0 .01 0M5 21.5c.6-4 3-5.6 6-5.6s5.4 1.6 6 5.6", line: "M146 48H152Q163 48 163 59V95Q163 106 174 106H188" },
  { name: "Search & AI Gap", icon: "M10 9a5 5 0 1 0 .01 0M13.8 17.8 17.5 21.5", line: "M146 106H188" },
  { name: "Channel Priority", icon: "M5 10h12M5 15h8M5 20h4", line: "M146 164H152Q163 164 163 153V117Q163 106 174 106H188" },
];

/** Three things we look into lead to one target, and a plan. */
const Blueprint = () => (
  <Sheet>
    {audits.map((a, i) => (
      <Draw key={a.name} d={a.line} delay={0.15 + i * 0.1} />
    ))}
    {audits.map((a, i) => (
      <Card key={a.name} x={10} y={26 + i * 58} w={136} h={44}>
        <rect x="8" y="8" width="28" height="28" rx="8" fill={wash} />
        <path d={a.icon} transform="translate(11 7)" stroke={blue} strokeWidth="1.8" fill="none" />
        <Words x={43} y={26} size={11}>
          {a.name}
        </Words>
      </Card>
    ))}
    <circle cx="228" cy="106" r="47" fill={wash} />
    <circle cx="228" cy="106" r="38" fill={blue} />
    <circle cx="228" cy="106" r="24" fill="none" stroke="#fff" strokeWidth="3" />
    <circle cx="228" cy="106" r="9" fill="#fff" />
    <Draw d="M228 153V168" delay={0.5} time={0.3} />
    <Card x={152} y={168} w={142} h={32} r={16}>
      <Words x={14} y={20}>
        90-Day Roadmap
      </Words>
      <Tick x={125} y={16} />
    </Card>
  </Sheet>
);

const tracks = [
  { name: "Visibility", from: 92 },
  { name: "Growth", from: 116 },
  { name: "Studio", from: 100 },
  { name: "Intelligence", from: 128 },
];
const LIVE = 236;

/** Four tracks start on their own day and all reach the same launch line. */
function Launch() {
  const still = usePrefersStill();
  return (
    <Sheet>
      <Card x={8} y={22} w={284} h={180} r={14} />
      {tracks.map(({ name, from }, i) => {
        const y = 78 + i * 32;
        return (
          <g key={name}>
            <Words x={20} y={y + 4}>
              {name}
            </Words>
            <rect x="92" y={y - 5} width="186" height="10" rx="5" fill="#edf0f5" />
            <motion.rect
              x={from}
              y={y - 5}
              width={LIVE - from}
              height="10"
              rx="5"
              fill={blue}
              style={{ transformBox: "fill-box", originX: 0 }}
              initial={still ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            />
          </g>
        );
      })}
      <path d={`M${LIVE} 54V190`} stroke={ink} strokeWidth="2" />
      {tracks.map(({ name }, i) => (
        <Tick key={name} x={LIVE} y={78 + i * 32} r={8} fill={ink} />
      ))}
      <rect x={LIVE - 45} y="32" width="90" height="24" rx="12" fill={ink} />
      <Words x={LIVE} y={47.5} size={10} fill="#fff" middle>
        LAUNCH LIVE
      </Words>
    </Sheet>
  );
}

const curve = "M20 182C110 178 170 144 262 56";

/** A curve that keeps getting steeper, with two things that are always running. */
function Compound() {
  const still = usePrefersStill();
  return (
    <Sheet>
      <defs>
        <linearGradient id="approach-rise" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor={blue} stopOpacity="0.2" />
          <stop offset="1" stopColor={blue} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${curve}V204H20Z`} fill="url(#approach-rise)" />
      <path d="M20 204H282" stroke={quiet} strokeWidth="1.5" />
      <Draw d={curve} width={5} time={0.9} />
      {[[106.1, 165.7], [174.5, 129.6]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="6" fill="#fff" stroke={blue} strokeWidth="3" />
      ))}
      <circle cx="262" cy="56" r="15" fill={blue} />
      <path d="M262 62V50M257 55l5-5 5 5" stroke="#fff" strokeWidth="2.4" fill="none" />
      <Card x={10} y={40} w={152} h={36} r={12}>
        {!still && (
          <circle cx="18" cy="18" r="5" fill={blue} className="pulse-ring" style={{ transformBox: "fill-box", transformOrigin: "center" }} />
        )}
        <circle cx="18" cy="18" r="4.5" fill={blue} />
        <Words x={31} y={22}>
          AI Workflows Active
        </Words>
      </Card>
      <Card x={148} y={156} w={144} h={36} r={12}>
        <Tick x={18} y={18} />
        <Words x={31} y={22} size={11}>
          Attribution: Tracked
        </Words>
      </Card>
    </Sheet>
  );
}

const drawings = { blueprint: Blueprint, launch: Launch, compound: Compound };
const inOrder = [Blueprint, Launch, Compound];

/** The drawing an editor chose for a step, or the one that belongs to its place in the list. */
export function ApproachVisual({ drawing, index }: { drawing: keyof typeof drawings | "auto"; index: number }) {
  const Drawing = drawing === "auto" ? inOrder[index % inOrder.length] : drawings[drawing];
  return <Drawing />;
}
