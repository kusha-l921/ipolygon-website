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
import { services, servicesIntro, type Service } from "@/data/siteContent";
import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { Arrow } from "@/components/ui/Button";
import { Showcase } from "@/components/visuals/Showcase";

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

function DeckCard({ service, index, progress }: { service: Service; index: number; progress: MotionValue<number> }) {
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
      className="absolute inset-0 origin-bottom overflow-hidden rounded-[32px]"
    >
      <Showcase name={service.visual} />
    </motion.div>
  );
}

function Copy({ service }: { service: Service }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className="font-semibold text-accent">{service.name}</p>
      <h3 className="display mt-3 text-[30px] sm:text-[34px] lg:text-[32px] xl:text-[36px]">{service.headline}</h3>
      <p className="mt-4 max-w-[40ch] text-[17px] leading-relaxed text-muted">{service.short}</p>
      <Link
        href={service.href}
        className="group mt-5 inline-flex items-center gap-2 font-semibold text-accent hover:text-accent-hover"
      >
        Learn More<span className="sr-only"> about {service.name}</span> <Arrow />
      </Link>
    </motion.div>
  );
}

export function ServicesDeckSection() {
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

  const service = services[active];
  const onRight = active % 2 === 1;

  return (
    <section id="services" className="bg-cream">
      <div className="px-5 pt-20 text-center lg:pt-28">
        <Image src="/images/ipolygon-mark.webp" alt="" width={34} height={47} className="mx-auto h-11 w-auto" />
        <MaskedHeading
          text={servicesIntro.heading}
          tint="help your business grow."
          className="mx-auto mt-6 max-w-[17ch] text-[40px] sm:text-[60px]"
        />
        <p className="mx-auto mt-5 max-w-[44ch] text-lg leading-relaxed text-muted">{servicesIntro.sub}</p>
      </div>

      {/* The first card starts close under the heading instead of half a screen below it. */}
      <div ref={runway} className="relative h-[340vh] lg:mt-[min(0px,calc(64px-max(50vh-260px,100px)))] short:hidden">
        <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden px-6 max-lg:pt-18">
          <div className="grid w-full max-w-[1360px] grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="flex min-h-[236px] flex-col justify-end lg:col-span-3 lg:justify-center">
              <AnimatePresence mode="wait" initial={false}>
                {onRight ? (
                  <div key={service.id} className="lg:hidden">
                    <Copy service={service} />
                  </div>
                ) : (
                  <Copy key={service.id} service={service} />
                )}
              </AnimatePresence>
            </div>
            <div className="lg:col-span-6">
              <div className="relative h-[min(40vh,460px)] w-full lg:h-[min(520px,calc(100vh-200px))]">
                {services.map((s, i) => (
                  <DeckCard key={s.id} service={s} index={i} progress={scrollYProgress} />
                ))}
              </div>
            </div>
            <div className="hidden lg:col-span-3 lg:block">
              <AnimatePresence mode="wait" initial={false}>
                {onRight && <Copy key={service.id} service={service} />}
              </AnimatePresence>
            </div>
          </div>
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1 lg:bottom-6">
            {services.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Show ${s.name}`}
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
        {services.map((s) => (
          <li key={s.id}>
            <h3 className="display text-[30px]">{s.headline}</h3>
            <p className="mt-3 max-w-[50ch] text-muted">{s.short}</p>
            <Link href={s.href} className="mt-3 inline-block font-semibold text-accent">
              Learn More<span className="sr-only"> about {s.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
