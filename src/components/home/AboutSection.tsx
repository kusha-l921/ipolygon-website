"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Brush, Check, Cpu, Search, TrendingUp, X } from "lucide-react";
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { Arrow } from "@/components/ui/Button";
import { usePrefersStill } from "@/hooks/usePrefersStill";
import type { BlockProps } from "@/lib/studio/blocks";

type Props = BlockProps<"AboutBentoSection">;
type Progress = { progress: MotionValue<number> };

/** When the cards let go of their corners, and when they have arrived. */
const PULL = [0.25, 0.72];

/** A joiner before each long dash, so no line starts with one. */
const tidy = (text: string) => text.replaceAll("—", "\u2060—");

/* ---------- The diagram ---------- */

/** In order: top left, top right, bottom left, bottom right. `x` and `y` push a card out, in its own widths and heights. */
const corners = [
  { icon: Search, x: -26, y: -84, tilt: -6 },
  { icon: TrendingUp, x: 26, y: -84, tilt: 5 },
  { icon: Brush, x: -26, y: 84, tilt: 4 },
  { icon: Cpu, x: 26, y: 84, tilt: -5 },
];

/** Where things rest: beside the hub on wide screens, above and below it on narrow ones. Beams start and end just out of sight. */
const plans = {
  wide: {
    size: [640, 540],
    card: "35%",
    hub: "22%",
    at: [[138, 140], [502, 140], [138, 400], [502, 400]],
    beams: ["M240 140H276Q296 140 296 160V212", "M400 140H364Q344 140 344 160V212", "M240 400H276Q296 400 296 380V328", "M400 400H364Q344 400 344 380V328"],
  },
  narrow: {
    size: [342, 410],
    card: "46.5%",
    hub: "31%",
    at: [[80, 62], [262, 62], [80, 348], [262, 348]],
    beams: ["M80 86V172Q80 192 100 192H124", "M262 86V172Q262 192 242 192H218", "M80 324V238Q80 218 100 218H124", "M262 324V238Q262 218 242 218H218"],
  },
} as const;
type Plan = keyof typeof plans;

/** Broken links to the four corners, each with a cross in the gap. They fade as the cards let go. */
function BrokenLinks({ progress }: Progress) {
  const opacity = useTransform(progress, [0.28, 0.48], [1, 0]);
  return (
    <motion.g style={{ opacity }} stroke="#a3afc1" strokeWidth="1.6" strokeLinecap="round" fill="none">
      {[[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([h, v]) => (
        <g key={`${h}${v}`} transform={`translate(320 270) scale(${-h} ${-v})`}>
          <path d="M44 72 122 172" strokeDasharray="5 5" />
          <circle cx="83" cy="122" r="11" fill="var(--color-paper)" stroke="#d3dae6" />
          <path d="m79 118 8 8M87 118l-8 8" stroke="#7f8b9d" />
        </g>
      ))}
    </motion.g>
  );
}

/** A solid beam that draws itself towards the hub, then carries a steady pulse of light. */
function Beam({ d, index, progress, moving }: Progress & { d: string; index: number; moving: boolean }) {
  const start = 0.66 + index * 0.02;
  const pathLength = useTransform(progress, [start, start + 0.18], [0, 1]);
  const shown = useTransform(progress, [start, start + 0.02], [0, 1]);
  const light = useTransform(progress, [0.86, 0.94], [0, 1]);
  const pulse = {
    d,
    pathLength: 100,
    className: "flow-light",
    strokeDasharray: "5 200",
    style: { animationDuration: "1.8s", animationDelay: `${index * -0.45}s` },
  };
  return (
    <g fill="none" strokeLinecap="round">
      <motion.path d={d} stroke="var(--color-accent)" strokeWidth="2.5" style={{ pathLength, opacity: shown }} />
      {moving && (
        <motion.g style={{ opacity: light }}>
          <path {...pulse} stroke="var(--color-accent-bright)" strokeWidth="11" opacity="0.28" />
          <path {...pulse} stroke="#8fb0ff" strokeWidth="4" />
        </motion.g>
      )}
    </g>
  );
}

/**
 * `changes` is off where only the finished picture is shown, so the old words take no room.
 * Starts as a lone, tilted vendor in its corner. Slides in, straightens, and becomes one of the four pillars.
 */
function PillarCard({ index, card, progress, changes }: Progress & { index: number; card: Props["card1"]; changes: boolean }) {
  const { icon: Icon, x, y, tilt } = corners[index];
  const left = useTransform(progress, [0, ...PULL], [`${x}%`, `${x * 0.88}%`, "0%"]);
  const top = useTransform(progress, [0, ...PULL], [`${y}%`, `${y * 0.9}%`, "0%"]);
  const rotate = useTransform(progress, [0, ...PULL], [tilt, tilt * 0.9, 0]);
  // The old name leaves upwards before the new one arrives, so the two never sit on top of each other.
  const before = useTransform(progress, [0.42, 0.485], [1, 0]);
  const beforeY = useTransform(progress, [0.42, 0.485], [0, -10]);
  const after = useTransform(progress, [0.475, 0.55], [0, 1]);
  const afterY = useTransform(progress, [0.475, 0.55], [10, 0]);
  return (
    <motion.div
      style={{ x: left, y: top, rotate }}
      className="grid rounded-[16px] border border-[#dce2ee] bg-linear-to-b from-white to-[#f9fbff] shadow-[0_1px_0_#d5ddec,0_2px_0_#c7d2e6,0_3px_0_#b8c5de,0_4px_0_#a9b8d6,0_16px_26px_-8px_rgba(15,23,42,0.2),0_12px_30px_-8px_rgba(0,56,232,0.18)]"
    >
      {changes && (
        <motion.div style={{ opacity: before, y: beforeY }} aria-hidden className="col-start-1 row-start-1 p-3 sm:p-4">
          <p className="flex items-center justify-between text-slate-light">
            <Icon size={17} />
            <X size={14} strokeWidth={2.5} />
          </p>
          <p className="mt-2 text-[14px] leading-tight font-semibold text-slate sm:text-[16px]">{card.oldName}</p>
          <p className="mt-1 text-[12px] leading-snug text-slate sm:text-[13px]">{card.oldText}</p>
        </motion.div>
      )}
      <motion.div style={{ opacity: after, y: afterY }} className="col-start-1 row-start-1 p-3 sm:p-4">
        <p className="flex items-center justify-between text-accent">
          <Icon aria-hidden size={17} />
          <span className="text-[12px] font-semibold tabular-nums">0{index + 1}</span>
        </p>
        <p className="mt-2 text-[14px] leading-tight font-semibold sm:text-[16px]">{card.name}</p>
        <p className="mt-1 text-[12px] leading-snug text-muted sm:text-[13px]">{card.text}</p>
      </motion.div>
    </motion.div>
  );
}

function Hub({ progress, width }: Progress & { width: string }) {
  const scale = useTransform(progress, PULL, [0.75, 1]);
  const opacity = useTransform(progress, PULL, [0.2, 1]);
  return (
    <div className="absolute top-1/2 left-1/2 aspect-square -translate-1/2" style={{ width }}>
      <motion.div style={{ scale, opacity }} className="relative size-full">
        <svg viewBox="0 0 100 100" aria-hidden className="absolute -inset-[17%] size-[134%] animate-[spin_26s_linear_infinite] motion-reduce:animate-none editing:animate-none">
          <circle cx="50" cy="50" r="48" fill="none" stroke="var(--color-accent)" strokeOpacity="0.4" strokeWidth="0.9" strokeDasharray="3 4" />
        </svg>
        <div className="grid size-full place-items-center rounded-full border-[3px] border-accent bg-linear-to-b from-white to-[#f2f6ff] shadow-[0_0_0_7px_rgba(0,56,232,0.09),0_0_38px_rgba(0,68,255,0.34),0_16px_28px_-8px_rgba(15,23,42,0.25)]">
          <Image src="/images/ipolygon-mark.webp" alt="iPolygon" width={48} height={66} className="h-[46%] w-auto" />
        </div>
      </motion.div>
    </div>
  );
}

/** Four scattered vendors become one connected team, as `progress` goes from 0 to 1. */
function Diagram({ p, plan, progress }: Progress & { p: Props; plan: Plan }) {
  const moving = !usePrefersStill();
  const { size, card, hub, at, beams } = plans[plan];
  const badge = useTransform(progress, [0.84, 0.94], [0, 1]);
  const badgeY = useTransform(progress, [0.84, 0.94], [14, 0]);
  const badgeScale = useTransform(progress, [0.84, 0.94], [0.92, 1]);
  return (
    <div className="w-full">
      <div className="relative" style={{ aspectRatio: size.join(" / ") }}>
        <div
          aria-hidden
          className="absolute -inset-8 bg-[radial-gradient(#c3cddd_1px,transparent_1.2px)] mask-[radial-gradient(closest-side,#000_35%,transparent)] bg-size-[22px_22px] opacity-70"
        />
        <svg viewBox={`0 0 ${size.join(" ")}`} aria-hidden className="absolute inset-0 size-full overflow-visible">
          {plan === "wide" && <BrokenLinks progress={progress} />}
          {beams.map((d, i) => (
            <Beam key={d} d={d} index={i} progress={progress} moving={moving} />
          ))}
        </svg>
        <Hub progress={progress} width={hub} />
        <ul>
          {[p.card1, p.card2, p.card3, p.card4].map((c, i) => (
            <li
              key={i}
              className="absolute -translate-1/2"
              style={{ width: card, left: `${(at[i][0] / size[0]) * 100}%`, top: `${(at[i][1] / size[1]) * 100}%` }}
            >
              <PillarCard index={i} card={c} progress={progress} changes={plan === "wide"} />
            </li>
          ))}
        </ul>
      </div>
      <motion.p
        style={{ opacity: badge, y: badgeY, scale: badgeScale }}
        className={`mx-auto flex w-fit items-center gap-2 rounded-full bg-accent px-3.5 py-2 text-center text-[12px] sm:px-4 leading-snug font-semibold text-white shadow-[0_12px_24px_-8px_rgba(0,56,232,0.5)] sm:text-[14px] ${plan === "wide" ? "-mt-5" : "mt-5"}`}
      >
        <Check aria-hidden size={15} strokeWidth={3} className="shrink-0" />
        {p.badge}
      </motion.p>
    </div>
  );
}

/* ---------- The words ---------- */

function Stage({ stage, now }: { stage: Props["before"]; now?: boolean }) {
  return (
    <>
      <p
        className={`inline-block rounded-full px-3 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase ${
          now ? "bg-accent text-white" : "bg-[#e1e6ee] text-slate"
        }`}
      >
        {stage.label}
      </p>
      <p className="mt-3 max-w-[42ch] text-[17px] leading-relaxed font-medium text-pretty">{tidy(stage.text)}</p>
    </>
  );
}

/** "Before" gives way to "with" as the cards start to change, and two short bars show how far along it is. */
function Story({ p, progress }: Progress & { p: Props }) {
  const before = useTransform(progress, [0.4, 0.46], [1, 0]);
  const beforeY = useTransform(progress, [0.4, 0.46], [0, -10]);
  const after = useTransform(progress, [0.45, 0.52], [0, 1]);
  const afterY = useTransform(progress, [0.45, 0.52], [10, 0]);
  const first = useTransform(progress, [0, 0.45], [0, 1]);
  const second = useTransform(progress, [0.45, 1], [0, 1]);
  return (
    <>
      <div aria-hidden className="mb-5 flex max-w-[180px] gap-2">
        {[first, second].map((scaleX, i) => (
          <span key={i} className="h-[3px] flex-1 overflow-hidden rounded-full bg-[#d5dce9]">
            <motion.span style={{ scaleX }} className={`block h-full origin-left ${i ? "bg-accent" : "bg-slate"}`} />
          </span>
        ))}
      </div>
      <div className="grid">
        <motion.div style={{ opacity: before, y: beforeY }} className="col-start-1 row-start-1">
          <Stage stage={p.before} />
        </motion.div>
        <motion.div style={{ opacity: after, y: afterY }} className="col-start-1 row-start-1">
          <Stage stage={p.after} now />
        </motion.div>
      </div>
    </>
  );
}

/** Pass `progress` for the scrolling version. Without it, both halves of the story stand one above the other. */
function Copy({ p, progress }: { p: Props; progress?: MotionValue<number> }) {
  return (
    <div>
      <p className="text-[11px] font-semibold tracking-[0.16em] text-accent uppercase">{p.eyebrow}</p>
      <MaskedHeading
        text={p.heading}
        tint={p.ending}
        className="mt-4 text-4xl leading-[1.06] sm:text-5xl [&_.tint]:text-accent [&_.tint]:italic"
      />
      <p className="mt-5 max-w-[46ch] text-[16px] leading-relaxed text-pretty text-muted sm:text-[17px]">{tidy(p.summary)}</p>
      <div className="mt-8">
        {progress ? (
          <Story p={p} progress={progress} />
        ) : (
          <div className="space-y-6">
            <div>
              <Stage stage={p.before} />
            </div>
            <div>
              <Stage stage={p.after} now />
            </div>
          </div>
        )}
      </div>
      <ul className="mt-8 flex divide-x divide-[#d5dce9] text-[13px] font-semibold whitespace-nowrap sm:text-[14px]">
        {[p.proof1, p.proof2, p.proof3].map((fact, i) => (
          <li key={i} className="px-3.5 first:pl-0 last:pr-0 sm:px-4">
            {fact}
          </li>
        ))}
      </ul>
      <Link
        href={p.link}
        className="group mt-4 inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-accent transition-colors hover:text-accent-hover"
      >
        {p.button}
        <Arrow />
      </Link>
    </div>
  );
}

/* ---------- The section ---------- */

/** The finished picture under the words: for phones, low windows, less motion, and the studio. */
function Still({ p }: { p: Props }) {
  const done = useMotionValue(1);
  return (
    <div className="mx-auto grid max-w-[560px] gap-12 px-6 py-20">
      <Copy p={p} />
      <Diagram p={p} plan="narrow" progress={done} />
    </div>
  );
}

/** Holds the section in place while the scattered cards pull together. Everything follows the scroll itself. */
function Pinned({ p }: { p: Props }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });
  return (
    <div ref={ref} className="relative h-[210vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-x-clip pt-14">
        <div className="mx-auto grid w-full max-w-[1240px] grid-cols-12 items-center gap-14 px-10">
          <div className="col-span-5">
            <Copy p={p} progress={progress} />
          </div>
          <div className="col-span-7 mx-auto w-full max-w-[calc((100vh-230px)*1.185)]">
            <Diagram p={p} plan="wide" progress={progress} />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Who we are, beside four scattered vendors that become one connected team. */
export function AboutSection(p: Props) {
  const still = usePrefersStill();
  return (
    <section data-part="About" className="bg-paper bg-linear-to-b from-[#eef0f4] to-paper to-[160px] text-ink">
      {!still && (
        <div className="hidden [@media(min-width:1024px)_and_(min-height:600px)]:block">
          <Pinned p={p} />
        </div>
      )}
      <div className={still ? "" : "[@media(min-width:1024px)_and_(min-height:600px)]:hidden"}>
        <Still p={p} />
      </div>
    </section>
  );
}
