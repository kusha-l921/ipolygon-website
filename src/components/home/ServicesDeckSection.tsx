"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { usePrefersStill } from "@/hooks/usePrefersStill";
import { useLenis } from "lenis/react";
import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { Arrow } from "@/components/ui/Button";
import { scenes } from "@/components/visuals/scenes";
import { Showcase, type Scene } from "@/components/visuals/Showcase";
import { useEditMode } from "@/components/studio/EditMode";
import type { BlockProps } from "@/lib/studio/blocks";

type Props = BlockProps<"CardSwipeServicesSection">;
type Card = Pick<Props["first"], "name" | "headline" | "text" | "button" | "link"> & { scene: Scene };

const cardsOf = ({ first, second, third }: Props): Card[] => [
  { ...first, scene: scenes.flow(first) },
  { ...second, scene: scenes.post(second) },
  { ...third, scene: scenes.brand(third) },
];

/** Scroll ranges in which card 1, then card 2, is swiped away. Between them, a card rests. */
const swipes = [
  [0.14, 0.44],
  [0.56, 0.86],
];
/** Where each card is at rest. The step buttons scroll here. */
const rests = [0, 0.5, 0.95];

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (t: number) => t * t * (3 - 2 * t);

/** How far swipe `i` has gone, from 0 to 1. Before the first card counts as done. */
function swiped(progress: number, i: number) {
  if (i < 0) return 1;
  const range = swipes[i];
  return range ? ease(clamp((progress - range[0]) / (range[1] - range[0]))) : 0;
}

function DeckCard({ card, index, progress }: { card: Card; index: number; progress: MotionValue<number> }) {
  const reduced = usePrefersStill();

  const transform = useTransform(progress, (p) => {
    const out = reduced ? 0 : swiped(p, index);
    // Far enough to clear the top of any screen, so no strip of the old card is left behind.
    if (out > 0) return `translateY(calc((-50% - 50vh - 40px) * ${out}))`;
    const arrived = swiped(p, index - 1);
    const next = swiped(p, index - 2);
    return `translateY(${18 * (1 - arrived) + 14 * (1 - next)}px) scale(${0.94 + 0.06 * arrived - 0.04 * (1 - next)})`;
  });
  const opacity = useTransform(progress, (p) => {
    if (reduced && swiped(p, index) > 0) return 1 - swiped(p, index);
    // The incoming card is solid before the one below it appears, so nothing shows through.
    const incoming = 0.9 + 0.1 * clamp(swiped(p, index - 1) / 0.5);
    return incoming * clamp((swiped(p, index - 2) - 0.6) / 0.4);
  });

  return (
    <motion.div
      data-deck-card
      style={{ transform, opacity, zIndex: 30 - index * 10 }}
      className="absolute inset-0 origin-bottom overflow-hidden round-32"
    >
      <Showcase scene={card.scene} />
    </motion.div>
  );
}

function Words({ card }: { card: Card }) {
  return (
    <>
      <p className="font-semibold text-accent">{card.name}</p>
      <h3 className="display mt-3 text-[30px] sm:text-[34px] lg:text-[32px] xl:text-[36px]">{card.headline}</h3>
      <p className="mt-4 max-w-[40ch] text-[17px] leading-relaxed text-muted">{card.text}</p>
      <Link
        href={card.link}
        className="group mt-5 inline-flex items-center gap-2 font-semibold text-accent hover:text-accent-hover"
      >
        {card.button}
        <span className="sr-only"> about {card.name}</span> <Arrow />
      </Link>
    </>
  );
}

function Copy({ card }: { card: Card }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
    >
      <Words card={card} />
    </motion.div>
  );
}

function Intro(p: Props) {
  return (
    <div className="px-5 pt-20 text-center lg:pt-28">
      <Image src="/images/ipolygon-mark.webp" alt="" width={34} height={47} className="mx-auto h-11 w-auto" />
      <MaskedHeading
        text={p.heading}
        tint={p.ending}
        className="mx-auto mt-6 max-w-[17ch] text-[40px] sm:text-[60px]"
      />
      <p className="mx-auto mt-5 max-w-[44ch] text-lg leading-relaxed text-muted">{p.sub}</p>
    </div>
  );
}

export function ServicesDeckSection(p: Props) {
  return useEditMode() ? <StillDeck {...p} /> : <Deck {...p} />;
}

/** In the studio: the three cards side by side, each above its own words, with nothing pinned. */
function StillDeck(p: Props) {
  return (
    <section className="bg-cream pb-20">
      <Intro {...p} />
      <ul className="mx-auto mt-14 grid max-w-[1360px] gap-8 px-6 md:grid-cols-3">
        {cardsOf(p).map((card, i) => (
          <li key={i}>
            <div className="relative mb-6 aspect-[10/9] overflow-hidden round-32">
              <Showcase scene={card.scene} />
            </div>
            <Words card={card} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function Deck(p: Props) {
  const cards = cardsOf(p);
  const runway = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: runway, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setActive(swipes.filter(([from, to]) => p > (from + to) / 2).length);
  });

  function goTo(i: number) {
    const el = runway.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    lenis?.scrollTo(top + rests[i] * (el.offsetHeight - window.innerHeight), { duration: 1.1 });
  }

  const card = cards[active];
  const onRight = active % 2 === 1;

  return (
    <section id="services" data-part="Services" className="bg-cream">
      <Intro {...p} />

      {/* The first card starts close under the heading instead of half a screen below it. */}
      <div ref={runway} className="relative h-[340vh] lg:mt-[min(0px,calc(64px-max(50vh-260px,100px)))] short:hidden">
        <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden px-6 max-lg:pt-18">
          <div className="grid w-full max-w-[1360px] grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="flex min-h-[236px] flex-col justify-end lg:col-span-3 lg:justify-center">
              <AnimatePresence mode="wait" initial={false}>
                {onRight ? (
                  <div key={active} className="lg:hidden">
                    <Copy card={card} />
                  </div>
                ) : (
                  <Copy key={active} card={card} />
                )}
              </AnimatePresence>
            </div>
            <div className="lg:col-span-6">
              <div className="relative h-[min(40vh,460px)] w-full lg:h-[min(520px,calc(100vh-200px))]">
                {cards.map((c, i) => (
                  <DeckCard key={i} card={c} index={i} progress={scrollYProgress} />
                ))}
              </div>
            </div>
            <div className="hidden lg:col-span-3 lg:block">
              <AnimatePresence mode="wait" initial={false}>
                {onRight && <Copy key={active} card={card} />}
              </AnimatePresence>
            </div>
          </div>
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1 lg:bottom-6">
            {cards.map((c, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show ${c.name}`}
                aria-current={i === active ? "step" : undefined}
                onClick={() => goTo(i)}
                className="group cursor-pointer px-1 py-3"
              >
                <span
                  className={`block h-1 w-9 rounded-full transition-colors duration-300 ${
                    i === active ? "bg-accent" : "bg-navy/20 group-hover:bg-slate-light"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Very short windows, such as a phone on its side, get a plain list. */}
      <ul className="hidden space-y-10 px-6 py-14 short:block">
        {cards.map((c, i) => (
          <li key={i}>
            <h3 className="display text-[30px]">{c.headline}</h3>
            <p className="mt-3 max-w-[50ch] text-muted">{c.text}</p>
            <Link href={c.link} className="mt-3 inline-block font-semibold text-accent">
              {c.button}
              <span className="sr-only"> about {c.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
