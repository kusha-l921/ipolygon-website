"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useLenis } from "lenis/react";
import { ArrowUpRight } from "lucide-react";
import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { useEditMode } from "@/components/studio/EditMode";
import { Arrow } from "@/components/ui/Button";
import { usePrefersStill } from "@/hooks/usePrefersStill";
import { gtmGroups, serviceHref, type GtmGroup } from "@/lib/gtm-services";
import type { BlockProps } from "@/lib/studio/blocks";
import { PillarVisual } from "./PillarVisual";

type Props = BlockProps<"CardSwipeServicesSection">;
type Pillar = Props["visibility"] & { group: GtmGroup };

const pillarsOf = (p: Props): Pillar[] => gtmGroups.map((group) => ({ ...p[group.key], group }));

const frame = "mx-auto w-full max-w-6xl px-6 lg:px-10";

/** Scroll ranges in which cards 1, 2 and 3 are swiped away. Between them, a card rests. */
const swipes = [
  [0.08, 0.3],
  [0.39, 0.61],
  [0.7, 0.92],
];
/** Where each card is at rest. The tabs scroll here. */
const rests = [0.02, 0.345, 0.655, 0.97];

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (t: number) => t * t * (3 - 2 * t);

/** How far swipe `i` has gone, from 0 to 1. Before the first card counts as done. */
function swiped(progress: number, i: number) {
  if (i < 0) return 1;
  const range = swipes[i];
  return range ? ease(clamp((progress - range[0]) / (range[1] - range[0]))) : 0;
}

type Moving = { pillar: Pillar; index: number; progress: MotionValue<number> };

/** Glides up and under the heading as its turn ends, while the next card rises to take its place. */
function DeckCard({ pillar, index, progress }: Moving) {
  const still = usePrefersStill();
  const transform = useTransform(progress, (p) => {
    const out = still ? 0 : swiped(p, index);
    if (out > 0) return `translateY(calc((-100% - 90px) * ${out})) scale(${1 - 0.04 * out})`;
    const arrived = still ? 1 : swiped(p, index - 1);
    const next = still ? 1 : swiped(p, index - 2);
    return `translateY(${26 * (1 - arrived) + 18 * (1 - next)}px) scale(${0.93 + 0.07 * arrived - 0.05 * (1 - next)})`;
  });
  const opacity = useTransform(progress, (p) => {
    if (still) return swiped(p, index - 1) * (1 - swiped(p, index));
    return clamp((swiped(p, index - 2) - 0.6) / 0.4);
  });
  return (
    <motion.div style={{ transform, opacity, zIndex: 30 - index * 10 }} className="absolute inset-0 origin-bottom will-change-transform">
      <PillarVisual pillar={pillar.group.key} cutout={pillar.cutoutImage} />
    </motion.div>
  );
}

/** The old words fade up and away as the new ones come in, both tied to the scroll. */
function DeckCopy({ pillar, index, progress, on }: Moving & { on: boolean }) {
  const still = usePrefersStill();
  const opacity = useTransform(progress, (p) => clamp((swiped(p, index - 1) - 0.42) / 0.4) * (1 - clamp(swiped(p, index) / 0.58)));
  const y = useTransform(progress, (p) => (still ? 0 : 36 * (1 - swiped(p, index - 1)) - 48 * swiped(p, index)));
  return (
    <motion.div style={{ opacity, y }} inert={!on} className="col-start-1 row-start-1 self-center will-change-transform">
      <Words pillar={pillar} index={index} />
    </motion.div>
  );
}

function Tab({ index, name, on, progress, onClick }: { index: number; name: string; on: boolean; progress: MotionValue<number>; onClick: () => void }) {
  const scaleX = useTransform(progress, (p) => swiped(p, index - 1));
  return (
    <button
      type="button"
      aria-current={on ? "step" : undefined}
      onClick={onClick}
      className={`cursor-pointer text-left text-[13px] font-semibold whitespace-nowrap transition-colors duration-200 ${on ? "text-ink" : "text-muted hover:text-ink"}`}
    >
      <span className="block pb-2">
        <span className={`mr-1.5 font-mono font-normal ${on ? "text-accent" : ""}`}>0{index + 1}</span>
        {name}
      </span>
      <span aria-hidden className="block h-0.5 overflow-hidden rounded-full bg-navy/12">
        <motion.span style={{ scaleX }} className="block h-full origin-left bg-accent" />
      </span>
    </button>
  );
}

function Words({ pillar, index }: { pillar: Pillar; index: number }) {
  return (
    <>
      <p className="text-[15px] font-semibold text-accent">
        0{index + 1} · {pillar.name}
      </p>
      <h3 className="display mt-4 text-4xl leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-[min(3.35rem,4.7vw,7.2vh)] lg:leading-[1.08]">
        {pillar.headline}
      </h3>
      <p className="mt-4 max-w-[30rem] text-lg leading-relaxed text-pretty text-muted">{pillar.text}</p>
      <ul aria-label={`Services in ${pillar.name}`} className="mt-6 flex flex-wrap gap-2">
        {pillar.group.services.map((s) => (
          <li key={s.slug}>
            <Link
              href={serviceHref(s)}
              className="inline-flex h-9 items-center gap-1 rounded-full border border-[#dce1ec] bg-card pr-2.5 pl-3.5 text-[13.5px] font-medium transition-colors duration-150 hover:border-accent hover:text-accent"
            >
              {s.name}
              <ArrowUpRight aria-hidden size={14} className="text-accent" />
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href={pillar.link}
        aria-label={`${pillar.button} ${pillar.name}`}
        className="group mt-6 inline-flex items-center gap-2 font-semibold text-accent hover:text-accent-hover"
      >
        {pillar.button} <Arrow />
      </Link>
    </>
  );
}

const Title = ({ p }: { p: Props }) => (
  <MaskedHeading text={p.title} tint={p.titleEnd} className="text-[26px] leading-tight sm:text-[30px] lg:text-[clamp(21px,2.15vw,28px)]" />
);

/** The pillars one under the other: on phones, in low windows and in the studio. */
function Stack({ p, pillars }: { p: Props; pillars: Pillar[] }) {
  return (
    <div className={`${frame} py-16 lg:py-20`}>
      <Title p={p} />
      <ul className="mt-10 space-y-16 border-t border-navy/12 pt-10">
        {pillars.map((pillar, i) => (
          <li key={pillar.group.key} className="grid gap-9 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-7">
              <Words pillar={pillar} index={i} />
            </div>
            <div className="mx-auto w-full max-w-[380px] px-2 lg:col-span-5">
              <PillarVisual pillar={pillar.group.key} cutout={pillar.cutoutImage} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Heading, tabs, words and cards on one screen. Everything moves with the scroll itself. */
function Deck({ p, pillars }: { p: Props; pillars: Pillar[] }) {
  const runway = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: runway, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (now) => {
    setActive(swipes.filter(([from, to]) => now > (from + to) / 2).length);
  });

  function goTo(i: number) {
    const el = runway.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    lenis?.scrollTo(top + rests[i] * (el.offsetHeight - window.innerHeight), { duration: 1.1 });
  }

  return (
    <div ref={runway} className="relative h-[360vh]">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-14">
        <div className={frame}>
          {/* Solid from here up, so cards slide away under the heading. */}
          <div className="relative z-40 flex items-end justify-between gap-8 border-b border-navy/12 pb-5 before:absolute before:-inset-x-10 before:bottom-0 before:h-screen before:bg-paper">
            <div className="relative">
              <Title p={p} />
            </div>
            <div className="relative flex shrink-0 gap-4 xl:gap-5">
              {pillars.map(({ group }, i) => (
                <Tab key={group.key} index={i} name={group.short} on={i === active} progress={scrollYProgress} onClick={() => goTo(i)} />
              ))}
            </div>
          </div>
          <div className="mt-9 grid grid-cols-12 items-center gap-14">
            <div className="col-span-7 grid">
              {pillars.map((pillar, i) => (
                <DeckCopy key={pillar.group.key} pillar={pillar} index={i} progress={scrollYProgress} on={i === active} />
              ))}
            </div>
            <div className="col-span-5">
              <div className="relative mx-auto aspect-[420/440] max-w-[min(400px,56vh)]">
                {pillars.map((pillar, i) => (
                  <DeckCard key={pillar.group.key} pillar={pillar} index={i} progress={scrollYProgress} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ServicesDeckSection(p: Props) {
  const editing = useEditMode();
  const pillars = pillarsOf(p);
  return (
    <section id="services" data-part="Services" className="bg-paper">
      {editing ? (
        <Stack p={p} pillars={pillars} />
      ) : (
        <>
          <div className="lg:[@media(min-height:640px)]:hidden">
            <Stack p={p} pillars={pillars} />
          </div>
          <div className="hidden lg:[@media(min-height:640px)]:block">
            <Deck p={p} pillars={pillars} />
          </div>
        </>
      )}
    </section>
  );
}
