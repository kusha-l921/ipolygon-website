"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { usePrefersStill } from "@/hooks/usePrefersStill";
import { ArrowUp, Check } from "lucide-react";
import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { useEditMode } from "@/components/studio/EditMode";
import type { BlockProps } from "@/lib/studio/blocks";

const WIDTH = 300;
const HEIGHT = 268;
const SWEEP = Math.PI * 0.75;

const clamp = (n: number) => Math.min(1, Math.max(0, n));
/** Starts gently, sweeps round, then slows to a stop, so the cards come to rest in the four corners. */
const turn = (p: number) => {
  const t = clamp(p / 0.9);
  return t * t * (3 - 2 * t);
};

type Vignette = {
  side: "left" | "right";
  big: string;
  small: string;
  header: ReactNode;
  body: ReactNode;
};

const Note = ({ children }: { children: ReactNode }) => <p className="mt-1 text-[13px] text-muted">{children}</p>;

/** Bars that climb to the right, each a step taller. */
const Bars = ({ heights, className }: { heights: number[]; className: string }) => (
  <span aria-hidden className={`flex items-end ${className}`}>
    {heights.map((height) => (
      <span key={height} className="flex-1 rounded-t-[4px] bg-accent" style={{ height }} />
    ))}
  </span>
);

/** The recessed upper part of a card, and the raised pills that sit in it. */
const tray = "h-[108px] border-b border-[#e1e7f2] bg-[#f3f6fb]";
const pill = "rounded-full border border-[#e2e7f0] bg-white font-semibold whitespace-nowrap shadow-[0_1px_2px_rgba(15,23,42,0.06)]";

type Props = BlockProps<"CircularRevolutionSection">;

/** In order: bottom right, bottom left, top left, top right. */
const vignettesOf = ({ reach, clients, growth, team }: Props): Vignette[] => [
  {
    ...reach,
    side: "right",
    header: (
      <div className={`relative ${tray}`}>
        <Bars heights={[12, 20, 29, 39, 50]} className="absolute top-3 left-5 h-[50px] w-[76px] gap-1.5" />
        <ul className="absolute bottom-2.5 left-5 flex gap-1.5 text-[11px]">
          {[reach.chip1, reach.chip2, reach.chip3].map((name, i) => (
            <li key={i} className={`px-2.5 py-0.5 ${pill}`}>
              {name}
            </li>
          ))}
        </ul>
      </div>
    ),
    body: <Note>{reach.note}</Note>,
  },
  {
    ...clients,
    side: "left",
    header: (
      <ul className={`grid grid-cols-2 content-center gap-2 px-5 text-[13px] ${tray}`}>
        {[clients.chip1, clients.chip2, clients.chip3, clients.chip4].map((name, i) => (
          <li key={i} className={`flex items-center gap-2 px-3 py-1.5 ${pill}`}>
            <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-accent" />
            {name}
          </li>
        ))}
      </ul>
    ),
    body: <Note>{clients.note}</Note>,
  },
  {
    ...growth,
    side: "left",
    header: (
      <div className={`relative ${tray}`}>
        <Bars heights={[14, 22, 31, 42, 55, 70, 86]} className="absolute inset-x-5 bottom-0 h-[86px] gap-2" />
        <p className={`absolute top-3 left-4 flex items-center gap-1 px-2.5 py-1 text-[11px] ${pill}`}>
          {growth.tag}
          <ArrowUp aria-hidden size={12} strokeWidth={3} className="text-accent" />
        </p>
      </div>
    ),
    body: <Note>{growth.note}</Note>,
  },
  {
    ...team,
    side: "right",
    header: <p className="bg-accent px-5 py-2 text-[12px] font-semibold whitespace-nowrap text-ivory">{team.tag}</p>,
    body: (
      <ul className="mt-2.5 space-y-1 border-t border-line pt-2.5 text-[13px] leading-[18px] font-medium">
        {[team.item1, team.item2, team.item3, team.item4].map((name, i) => (
          <li key={i} className="flex items-center justify-between">
            {name} <Check aria-hidden size={14} strokeWidth={3} className="text-accent" />
          </li>
        ))}
      </ul>
    ),
  },
];

/** A thick white slab, tilted towards the light at the top left, that drifts slightly as it travels. */
function VignetteCard({ v, drift }: { v: Vignette; drift?: MotionValue<number> }) {
  return (
    <motion.div className="relative overflow-visible" style={{ width: WIDTH, height: HEIGHT, x: drift }}>
      <div className="impact-card-3d h-full text-ink">
        <div className="overflow-hidden rounded-t-[calc(21px*var(--round))]">{v.header}</div>
        <div className="px-5 pt-4">
          <p className="font-serif text-[44px] leading-[0.9] tracking-[-0.03em] whitespace-nowrap">{v.big}</p>
          <p className="mt-2 text-[15px] font-semibold">{v.small}</p>
          {v.body}
        </div>
      </div>
    </motion.div>
  );
}

/** What the section is about, in one glance. */
function Statement({ p, className, size }: { p: Props; className?: string; size: string }) {
  return (
    <div className={`text-center ${className}`}>
      <p className="inline-block rounded-full border border-[#dce1ec] bg-white px-3.5 py-1 text-[11px] font-semibold tracking-[0.14em] text-accent uppercase shadow-xs">
        {p.eyebrow}
      </p>
      <MaskedHeading text={p.heading} tint={p.ending} className={`mt-4 [&_.tint]:text-accent ${size}`} />
      <p className="mx-auto mt-4 max-w-[46ch] text-[15px] leading-normal text-balance text-muted lg:text-[16px]">{p.sub}</p>
    </div>
  );
}

function Orbiting({
  v,
  index,
  progress,
  radiusX,
  radiusY,
  fit,
}: {
  v: Vignette;
  index: number;
  progress: MotionValue<number>;
  radiusX: MotionValue<number>;
  radiusY: MotionValue<number>;
  fit: MotionValue<number>;
}) {
  const corner = (index * Math.PI) / 2 + Math.PI / 4;
  const angle = useTransform(progress, (p) => corner + (turn(p) - 1) * SWEEP);
  const x = useTransform(() => Math.cos(angle.get()) * radiusX.get());
  const y = useTransform(() => Math.sin(angle.get()) * radiusY.get());
  const grow = useTransform(progress, [0, 0.36, 0.55, 1], [0.21, 0.62, 0.98, 1.02]);
  const scale = useTransform(() => grow.get() * fit.get());
  const drift = useTransform(progress, [0, 0.8], [v.side === "left" ? 46 : -46, 0]);

  return (
    <motion.li
      data-orbit-card
      style={{ x, y, scale, marginLeft: -WIDTH / 2, marginTop: -HEIGHT / 2 }}
      className="absolute top-1/2 left-1/2"
    >
      <VignetteCard v={v} drift={drift} />
    </motion.li>
  );
}

export function RevolutionSection(p: Props) {
  return useEditMode() ? <StillRevolution {...p} /> : <Revolution {...p} />;
}

/** In the studio: the statement above its four cards, with nothing pinned. */
function StillRevolution(p: Props) {
  return (
    <section className="bg-[#eef0f4] px-6 py-20 text-ink">
      <Statement p={p} size="text-[44px]" />
      <ul className="mx-auto mt-14 flex max-w-[760px] flex-wrap justify-center gap-10">
        {vignettesOf(p).map((v, i) => (
          <li key={i}>
            <VignetteCard v={v} />
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Four layered cards grow in from a distance and revolve around a fixed statement. No visible track. */
function Revolution(p: Props) {
  const vignettes = vignettesOf(p);
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersStill();
  const radiusX = useMotionValue(520);
  const radiusY = useMotionValue(300);
  const fit = useMotionValue(1);
  // Starts as soon as the section comes into view, so the cards are already moving when it locks in place.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end end"] });
  const source = useTransform(scrollYProgress, (p) => (reduced ? 1 : p));
  const smoothProgress = useSpring(source, { stiffness: 75, damping: 24 });

  // Keep the ring as wide as the screen allows, clear of the statement and the edges.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new ResizeObserver(() => {
      const { clientWidth: w, clientHeight: h } = stage;
      const f = Math.min(1.05, Math.max(0.6, Math.min(w / 1440, h / 940)));
      fit.set(f);
      radiusX.set(Math.min(w * 0.41, 660, w / 2 - (WIDTH / 2) * f - 12));
      radiusY.set(Math.min(h * 0.36, 350, h / 2 - (HEIGHT / 2) * f - 8));
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, [radiusX, radiusY, fit]);

  return (
    <section aria-label="Our impact" data-part="Impact" className="bg-[#eef0f4] text-ink">
      <div ref={sectionRef} className="relative h-[280vh] compact:hidden">
        <div ref={stageRef} className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
          <ul>
            {vignettes.map((v, i) => (
              <Orbiting
                key={i}
                v={v}
                index={i}
                progress={smoothProgress}
                radiusX={radiusX}
                radiusY={radiusY}
                fit={fit}
              />
            ))}
          </ul>
          <Statement
            p={p}
            className="relative z-20 max-w-[320px] lg:max-w-none"
            size="text-[30px] lg:text-[clamp(32px,min(3.4vw,5.7vh),58px)]"
          />
        </div>
      </div>

      <div className="hidden px-5 py-20 compact:block">
        <Statement p={p} size="text-[32px]" />
        <ul className="mx-auto mt-12 flex max-w-xl flex-col gap-8">
          {vignettes.map((v, i) => (
            <li key={i} className={i % 2 ? "self-end" : "self-start"}>
              <VignetteCard v={v} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
