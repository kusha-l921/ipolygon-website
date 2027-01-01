"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowUp, ArrowUpRight, Bot, PenTool, Search, TrendingUp, type LucideIcon } from "lucide-react";
import { usePrefersStill } from "@/hooks/usePrefersStill";
import type { GtmGroupKey } from "@/lib/gtm-services";

type Pillar = { key: GtmGroupKey; short: string; services: { name: string; slug: string }[] };

/** The words of the diagram. `leads` is the outcome card that lights up with the pillar. */
const details: Record<GtmGroupKey, { icon: LucideIcon; covers: string; action: string; leads: number }> = {
  visibility: { icon: Search, covers: "SEO · AI Search · Social", action: "Rank on Google, AI & social", leads: 0 },
  growth: { icon: TrendingUp, covers: "Ads · Media · Outreach", action: "Turn ads & outreach into calls", leads: 1 },
  studio: { icon: PenTool, covers: "Brand · UI/UX · Websites", action: "Design brands & sites that convert", leads: 2 },
  intelligence: { icon: Bot, covers: "AI Agents · Automation", action: "Automate growth with AI agents", leads: 2 },
};

const STAY = 2600;
const snap = { type: "spring", stiffness: 480, damping: 28 } as const;

/** Seconds a light takes along a beam. Whatever it hits ticks on the same beat. */
const IN = 0.9;
const OUT = 1.2;

type Point = [x: number, y: number];
type Drawing = { w: number; h: number; pillars: Point[]; hub: Point; outcomes: Point[]; beam: (a: Point, b: Point) => string; className: string };

/*
 * The same diagram twice. Wide cards flow left to right. Narrow ones flow top to bottom, so every line of text keeps
 * its room. Points are where the beams end, hidden under the nodes.
 */
const wide: Drawing = {
  w: 580,
  h: 400,
  pillars: [50, 150, 250, 350].map((y) => [130, y]),
  hub: [304, 188],
  outcomes: [56, 200, 344].map((y) => [480, y]),
  beam: ([x1, y1], [x2, y2]) => {
    const bend = (x2 - x1) * 0.55;
    return `M${x1} ${y1}C${x1 + bend} ${y1} ${x2 - bend} ${y2} ${x2} ${y2}`;
  },
  className: "hidden @min-[500px]:block",
};
const narrow: Drawing = {
  w: 318,
  h: 424,
  pillars: [
    [140, 28],
    [178, 28],
    [80, 90],
    [238, 90],
  ],
  hub: [159, 196],
  outcomes: [50, 159, 268].map((x) => [x, 350]),
  beam: ([x1, y1], [x2, y2]) =>
    y1 < 40 ? `M${x1} ${y1}Q${x2} ${y1} ${x2} ${y1 + 45}L${x2} ${y2}` : `M${x1} ${y1}C${x1} ${y1 + 80} ${x2} ${y2 - 80} ${x2} ${y2}`,
  className: "@min-[500px]:hidden",
};

/** Where a node's middle sits in both drawings, as CSS variables in percent. */
const place = (n: Point, w: Point) =>
  ({
    "--nx": `${(n[0] / narrow.w) * 100}%`,
    "--ny": `${(n[1] / narrow.h) * 100}%`,
    "--wy": `${(w[1] / wide.h) * 100}%`,
  }) as CSSProperties;
const pillarPlaces = narrow.pillars.map(([, y], i) => place([i % 2 ? 241 : 77, y], wide.pillars[i]));
const outcomePlaces = narrow.outcomes.map(([x], i) => place([x, 376], wide.outcomes[i]));

/** A point of light with a soft glow, running along a beam. */
function Light({ d, time, delay, faint }: { d: string; time: number; delay: number; faint?: boolean }) {
  const style = { animationDuration: `${time}s`, animationDelay: `${delay}s` };
  const shared = { d, pathLength: 100, className: "flow-light", style, strokeDasharray: "5 200" };
  return (
    <g fill="none" stroke="var(--color-accent-bright)" strokeLinecap="round" opacity={faint ? 0.45 : 1}>
      {!faint && <path {...shared} strokeWidth="9" opacity="0.2" />}
      <path {...shared} strokeWidth={faint ? 2.5 : 3.5} />
    </g>
  );
}

function Beams({ active, leads, still }: { active: number; leads: number; still: boolean }) {
  return [wide, narrow].map(({ w, h, pillars, hub, outcomes: ends, beam, className }) => {
    const inputs = pillars.map((p) => beam(p, hub));
    const outputs = ends.map((p) => beam(hub, p));
    const lit = { stroke: "var(--color-accent)", strokeWidth: 2.25, initial: still ? (false as const) : { pathLength: 0 }, animate: { pathLength: 1 } };
    return (
      <svg key={w} aria-hidden viewBox={`0 0 ${w} ${h}`} fill="none" className={`absolute inset-0 size-full ${className}`}>
        {[...inputs, ...outputs].map((d) => (
          <path key={d} d={d} stroke="var(--color-accent)" strokeOpacity="0.18" strokeWidth="1.5" />
        ))}
        <motion.path key={`in${active}`} d={inputs[active]} {...lit} transition={{ duration: 0.28, ease: "easeOut" }} />
        <motion.path key={`out${active}`} d={outputs[leads]} {...lit} transition={{ duration: 0.28, delay: 0.2, ease: "easeOut" }} />
        {!still && (
          <>
            {inputs.map((d, i) => i !== active && <Light key={d} d={d} time={2.4} delay={i * -0.7} faint />)}
            {outputs.map((d, i) => i !== leads && <Light key={d} d={d} time={2.4} delay={i * -0.8} faint />)}
            {[0, 1].map((n) => (
              <Light key={`${active}-${n}`} d={inputs[active]} time={IN} delay={(n * IN) / 2} />
            ))}
            <Light key={`lead${active}`} d={outputs[leads]} time={OUT} delay={0} />
          </>
        )}
      </svg>
    );
  });
}

/** The iPolygon mark inside two rings that turn opposite ways. It ripples as signals arrive, and says what the lit pillar does. */
function Hub({ still, action }: { still: boolean; action: string }) {
  return (
    <div className="absolute top-[46.2%] left-1/2 w-[24%] -translate-1/2 @min-[500px]:top-[47%] @min-[500px]:left-[52.4%] @min-[500px]:w-[20%]">
      <div className="relative grid aspect-square place-items-center">
        <svg aria-hidden viewBox="0 0 100 100" fill="none" stroke="var(--color-accent)" className="absolute inset-0 size-full">
          <circle
            cx="50"
            cy="50"
            r="48.5"
            strokeWidth="1.1"
            strokeOpacity="0.4"
            strokeDasharray="3 6"
            className={`origin-center ${still ? "" : "animate-[spin_16s_linear_infinite]"}`}
          />
          <circle
            cx="50"
            cy="50"
            r="41.5"
            strokeWidth="1.3"
            strokeOpacity="0.6"
            strokeDasharray="16 9"
            className={`origin-center ${still ? "" : "animate-[spin_11s_linear_infinite_reverse]"}`}
          />
        </svg>
        {!still && (
          <span
            aria-hidden
            style={{ animationDuration: `${IN}s`, animationDelay: `${IN}s` }}
            className="hub-hit absolute size-[68%] rounded-full bg-accent-bright opacity-0"
          />
        )}
        <span className="relative grid size-[68%] place-items-center rounded-full border-2 border-accent/20 bg-card shadow-md">
          <Image src="/images/ipolygon-mark.webp" alt="iPolygon" width={34} height={47} className="h-[46%] w-auto" />
        </span>
      </div>
      <div className="absolute top-full left-1/2 mt-1.5 flex -translate-x-1/2 flex-col items-center gap-2 whitespace-nowrap @min-[500px]:gap-3.5">
        <p className="bg-card px-1 py-0.5 text-[10px] leading-none font-semibold tracking-[0.18em] text-accent uppercase">GTM Engine</p>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={action}
            data-action
            initial={{ opacity: 0, y: still ? 0 : 6, scale: still ? 1 : 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1, transition: still ? { duration: 0 } : snap }}
            exit={{ opacity: 0, transition: { duration: still ? 0 : 0.08 } }}
            className="rounded-full bg-accent-wash px-3 py-1 text-xs font-medium text-accent"
          >
            {action}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}

const outcomes: { name: string; from: string; picture: (still: boolean) => ReactNode }[] = [
  {
    name: "Inbound Buyers",
    from: "From Google & AI",
    picture: (still) => (
      <span className="flex h-6 items-end gap-1">
        <span className="relative mr-1 size-2 self-center rounded-full bg-accent-bright">
          {!still && <span className="absolute inset-0 rounded-full bg-accent-bright pulse-ring" />}
        </span>
        {[45, 70, 100].map((height, i) => (
          <span
            key={height}
            style={{ height: `${height}%`, animationDelay: `${i * 0.12}s` }}
            className={`w-1.5 origin-bottom rounded-sm bg-accent/30 last:bg-accent ${still ? "" : "flow-bar"}`}
          />
        ))}
      </span>
    ),
  },
  {
    name: "Booked Calls",
    from: "From ads & outreach",
    picture: (still) => (
      <svg viewBox="0 0 56 24" fill="none" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-14">
        <path d="M2 21 14 15l10 3L38 8l16-5" stroke="var(--color-accent)" strokeOpacity="0.2" strokeWidth="2.5" />
        <path
          d="M2 21 14 15l10 3L38 8l16-5"
          pathLength={100}
          strokeDasharray="100 200"
          stroke="var(--color-accent)"
          strokeWidth="2.5"
          className={still ? "" : "flow-draw"}
        />
      </svg>
    ),
  },
  {
    name: "Higher Revenue",
    from: "From web & AI",
    picture: (still) => (
      <span className="relative grid size-6 place-items-center rounded-full bg-accent text-white">
        {!still && <span className="absolute inset-0 rounded-full bg-accent-bright hub-hit [animation-duration:1.2s]" />}
        <ArrowUp size={15} strokeWidth={3} className="relative" />
      </span>
    ),
  },
];

/**
 * Go-to-market as one moving picture: four pillars send signals into iPolygon, and the lit one shows its
 * outcome. Pillars take turns. A pointer or the keyboard on the card holds the current one, and a click keeps it for good.
 */
export function GtmEngine({ pillars }: { pillars: Pillar[] }) {
  const still = usePrefersStill();
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const [picked, setPicked] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const onScreen = useInView(ref, { amount: 0.2 });
  const { action, leads } = details[pillars[active].key];
  const cycling = !still && !held && !picked && onScreen;

  useEffect(() => {
    if (!cycling) return;
    const next = setTimeout(() => setActive((active + 1) % pillars.length), STAY);
    return () => clearTimeout(next);
  }, [cycling, active, pillars.length]);

  return (
    <div
      ref={ref}
      data-gtm-engine
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setHeld(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHeld(false)}
      className={`@container overflow-hidden round-24 border border-line bg-card bg-[radial-gradient(rgb(15_23_42/0.07)_1px,transparent_1px)] bg-size-[18px_18px] p-4 text-ink shadow-[0_24px_64px_-24px_rgb(15_23_42/0.08)] sm:p-6 ${
        onScreen ? "" : "[&_*]:[animation-play-state:paused]!"
      }`}
    >
      <div className="relative mx-auto aspect-[318/424] max-w-[640px] @min-[500px]:aspect-[580/400]">
        <Beams active={active} leads={leads} still={still} />
        {pillars.map(({ key, short }, i) => {
          const on = i === active;
          const { icon: Icon, covers } = details[key];
          return (
            <div
              key={key}
              style={pillarPlaces[i]}
              className="absolute top-(--ny) left-(--nx) w-[48.4%] -translate-1/2 @min-[500px]:top-(--wy) @min-[500px]:left-0 @min-[500px]:w-[176px] @min-[500px]:translate-x-0"
            >
              <motion.button
                type="button"
                aria-pressed={on}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                onClick={() => {
                  setPicked(true);
                  setActive(i);
                }}
                initial={false}
                animate={{ scale: on ? 1.03 : 1 }}
                transition={still ? { duration: 0 } : snap}
                className={`w-full cursor-pointer round-12 border bg-card px-2.5 py-2 text-left whitespace-nowrap transition-[border-color,box-shadow] duration-150 ${
                  on ? "border-accent shadow-[0_0_0_4px_var(--color-accent-wash),0_10px_24px_-10px_var(--color-accent)]" : "border-line"
                }`}
              >
                <span className={`flex items-center gap-1.5 text-[13.5px] leading-tight font-semibold ${on ? "text-accent" : ""}`}>
                  <Icon aria-hidden size={14} className={`shrink-0 ${on ? "" : "text-muted"}`} />
                  {short}
                </span>
                <span className="mt-1 block text-[11px] leading-tight text-[#64748b]">{covers}</span>
              </motion.button>
            </div>
          );
        })}
        <Hub still={still} action={action} />
        {outcomes.map(({ name, from, picture }, i) => {
          const on = i === leads;
          return (
            <div
              key={name}
              style={outcomePlaces[i]}
              className="absolute top-(--ny) left-(--nx) w-[32%] -translate-1/2 @min-[500px]:top-(--wy) @min-[500px]:right-0 @min-[500px]:left-auto @min-[500px]:w-[132px] @min-[500px]:translate-x-0"
            >
              <div
                key={on ? active : "off"}
                data-on={on || undefined}
                style={{ animationDuration: `${OUT}s` }}
                className={`round-12 border bg-card px-2 py-2.5 transition-colors duration-150 @min-[500px]:px-3 ${
                  on
                    ? "border-accent shadow-[0_0_0_4px_var(--color-accent-wash),0_10px_24px_-10px_var(--color-accent)]"
                    : "border-line shadow-[0_10px_24px_-14px_rgb(15_23_42/0.25)]"
                } ${on && !still ? "flow-tick" : ""}`}
              >
                <span aria-hidden>{picture(still || !on)}</span>
                <span className="mt-2 block text-[11px] leading-tight font-semibold whitespace-nowrap @min-[500px]:text-[13px]">{name}</span>
                <span className="mt-1 block min-h-[2lh] text-[11px] leading-tight text-balance text-[#64748b] @min-[500px]:min-h-0 @min-[500px]:whitespace-nowrap">
                  {from}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 border-t border-line pt-3.5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.ul
            key={pillars[active].key}
            initial={{ opacity: 0, y: still ? 0 : 8 }}
            animate={{ opacity: 1, y: 0, transition: still ? { duration: 0 } : snap }}
            exit={{ opacity: 0, transition: { duration: still ? 0 : 0.08 } }}
            className="-m-1 flex gap-2 overflow-x-auto p-1 [scrollbar-width:none]"
          >
            {pillars[active].services.map((s) => (
              <li key={s.slug} className="shrink-0">
                <Link
                  href={`/services/${s.slug}`}
                  className="inline-flex h-8 items-center gap-1 rounded-full border border-line bg-paper pr-2 pl-3 text-[12px] font-medium whitespace-nowrap transition-colors duration-150 hover:border-accent hover:bg-accent-wash hover:text-accent"
                >
                  {s.name}
                  <ArrowUpRight aria-hidden size={13} className="text-accent" />
                </Link>
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </div>
  );
}
