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
import { Check } from "lucide-react";
import { MaskedHeading } from "@/components/motion/MaskedHeading";
import type { PictureName } from "@/lib/media";
import { EditorialImage } from "@/components/ui/EditorialImage";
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
  picture: PictureName;
  side: "left" | "right";
  big: string;
  small: string;
  body: ReactNode;
};

function Line({ children }: { children: ReactNode }) {
  return (
    <p className="mt-3 flex items-center gap-2 border-t border-line pt-3 text-[13px] text-muted">
      <span className="grid size-4 shrink-0 place-items-center rounded-full bg-accent text-paper">
        <Check aria-hidden size={10} strokeWidth={4} />
      </span>
      {children}
    </p>
  );
}

function Growth() {
  return (
    <svg viewBox="0 0 170 40" aria-hidden className="mt-3 w-full">
      <motion.path
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, delay: 0.3 }}
        d="M2 36C40 34 52 26 78 25S124 16 140 11 158 5 166 4"
        fill="none"
        stroke="var(--color-accent-bright)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="166" cy="4" r="4" fill="var(--color-accent-bright)" />
    </svg>
  );
}

type Props = BlockProps<"CircularRevolutionSection">;

/** In order: bottom right, bottom left, top left, top right. */
const vignettesOf = ({ reach, clients, growth, team }: Props): Vignette[] => [
  { ...reach, side: "right", body: <Line>{reach.note}</Line> },
  { ...clients, side: "left", body: <Line>{clients.note}</Line> },
  { ...growth, side: "left", body: <Growth /> },
  {
    ...team,
    side: "right",
    body: (
      <ul className="mt-3 space-y-1.5 border-t border-line pt-3 text-[13px]">
        {[team.item1, team.item2, team.item3].map((name, i) => (
          <li key={i} className="flex items-center justify-between">
            {name} <Check aria-hidden size={14} strokeWidth={3} className="text-accent" />
          </li>
        ))}
      </ul>
    ),
  },
];

/** A picture tile with a detail card overlapping it. The two drift apart slightly as they travel. */
function VignetteCard({ v, drift, zoom }: { v: Vignette; drift?: MotionValue<number>; zoom?: MotionValue<number> }) {
  const left = v.side === "left";
  return (
    <div className="relative" style={{ width: WIDTH, height: HEIGHT }}>
      <div
        className={`absolute top-0 h-[204px] w-[244px] overflow-hidden round-22 ${left ? "left-0" : "right-0"}`}
      >
        <motion.div style={{ scale: zoom }} className="absolute inset-0">
          <EditorialImage name={v.picture} sizes="380px" />
        </motion.div>
      </div>
      <motion.div
        style={{ x: drift }}
        className={`absolute bottom-0 w-[232px] panel round-16 p-5 ${left ? "right-0" : "left-0"}`}
      >
        <p className="font-serif text-[36px] leading-none tracking-[-0.03em] whitespace-nowrap">{v.big}</p>
        <p className="mt-2 text-[14px] font-semibold">{v.small}</p>
        {v.body}
      </motion.div>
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
  const zoom = useTransform(progress, [0, 0.8], [1.7, 1.05]);
  const drift = useTransform(progress, [0, 0.8], [v.side === "left" ? 46 : -46, 0]);

  return (
    <motion.li
      data-orbit-card
      style={{ x, y, scale, marginLeft: -WIDTH / 2, marginTop: -HEIGHT / 2 }}
      className="absolute top-1/2 left-1/2"
    >
      <VignetteCard v={v} drift={drift} zoom={zoom} />
    </motion.li>
  );
}

export function RevolutionSection(p: Props) {
  return useEditMode() ? <StillRevolution {...p} /> : <Revolution {...p} />;
}

/** In the studio: the statement above its four cards, with nothing pinned. */
function StillRevolution(p: Props) {
  return (
    <section className="on-dark bg-navy px-6 py-20 text-cream">
      <MaskedHeading text={p.heading} tint={p.ending} className="text-center text-[44px]" />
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
    <section aria-label="Our impact" data-part="Impact" className="on-dark bg-navy text-cream">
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
          <MaskedHeading
            text={p.heading}
            tint={p.ending}
            className="relative z-20 max-w-[320px] text-center text-[38px] lg:max-w-none lg:text-[clamp(34px,min(3.4vw,5.7vh),58px)]"
          />
        </div>
      </div>

      <div className="hidden px-5 py-20 compact:block">
        <MaskedHeading text={p.heading} tint={p.ending} className="text-center text-[36px]" />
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
