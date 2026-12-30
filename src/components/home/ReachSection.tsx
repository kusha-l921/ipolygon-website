"use client";

import { motion } from "framer-motion";
import { farDots, indiaDots, landRings, mapSize, mumbai } from "@/data/landDots";
import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { useEditMode } from "@/components/studio/EditMode";
import type { BlockProps } from "@/lib/studio/blocks";

const origin = { transformOrigin: `${mumbai[0]}px ${mumbai[1]}px` };
const spread = (i: number) => ({
  hidden: { opacity: 0, scale: 0.9 },
  shown: { opacity: 1, scale: 1, transition: { duration: 0.8, delay: i * 0.11, ease: [0.22, 1, 0.36, 1] as const } },
});

const flash = (i: number) => ({
  hidden: { opacity: 0 },
  shown: { opacity: [0, 0.9, 0], transition: { duration: 1.3, delay: 0.25 + i * 0.2 } },
});

/** World map made of dots. It spreads outwards from Mumbai as it scrolls into view, and a wave of light follows. */
export function ReachSection(p: BlockProps<"DotMatrixReachSection">) {
  const editing = useEditMode();
  return (
    <section data-part="Impact" className="overflow-hidden bg-paper py-24 lg:py-32">
      <div className="px-5 text-center">
        <MaskedHeading
          text={p.heading}
          tint={p.ending}
          className="mx-auto max-w-[18ch] text-[40px] sm:text-[60px]"
        />
        <Reveal>
          <p className="mx-auto mt-5 max-w-[54ch] text-balance text-lg leading-relaxed text-muted">{p.sub}</p>
        </Reveal>
      </div>
      <motion.svg
        viewBox={`0 0 ${mapSize[0]} ${mapSize[1]}`}
        role="img"
        aria-label="Dotted world map with Mumbai, India highlighted"
        initial={editing ? "shown" : "hidden"}
        whileInView="shown"
        viewport={{ once: true, amount: 0.3 }}
        className="mt-10 -ml-[84%] block w-[190%] max-w-none sm:mx-auto sm:w-[min(94%,1240px)] lg:mt-14"
      >
        <g fill="none" strokeLinecap="round" strokeWidth="5.6">
          {landRings.map((d, i) => (
            <motion.path
              key={i}
              data-reveal
              d={d}
              stroke="var(--color-slate-light)"
              variants={spread(i + 1)}
              style={origin}
            />
          ))}
          {landRings.map((d, i) => (
            <motion.path key={i} d={d} stroke="var(--color-accent)" variants={flash(i + 1)} />
          ))}
          <motion.path
            data-reveal
            d={indiaDots}
            stroke="var(--color-navy)"
            strokeWidth="6.8"
            variants={spread(0)}
            style={origin}
          />
        </g>
        <motion.g data-reveal variants={spread(7)} style={origin} fill="var(--color-accent-bright)">
          {farDots.map(([x, y], i) => (
            <g key={x}>
              <circle cx={x} cy={y} r="12" className="ripple" style={{ animationDelay: `${i * -0.5}s` }} />
              <circle cx={x} cy={y} r="4.4" />
            </g>
          ))}
        </motion.g>
        <g fill="var(--color-accent-bright)">
          <circle cx={mumbai[0]} cy={mumbai[1]} r="24" className="ripple" />
          <circle cx={mumbai[0]} cy={mumbai[1]} r="24" className="ripple [animation-delay:-1.4s]" />
          <circle cx={mumbai[0]} cy={mumbai[1]} r="8" stroke="var(--color-paper)" strokeWidth="2.5" />
        </g>
        <g transform={`translate(${mumbai[0] - 116} ${mumbai[1] + 14})`}>
          <rect width="98" height="36" rx="18" fill="var(--color-navy-deep)" />
          <text
            x="49"
            y="24"
            textAnchor="middle"
            fontSize="18"
            fontWeight="600"
            fill="var(--color-cream)"
            className="font-sans"
          >
            Mumbai
          </text>
        </g>
      </motion.svg>
      <div className="mt-10 text-center lg:mt-14">
        <ButtonLink href={p.link} variant="dark">
          {p.button}
        </ButtonLink>
      </div>
    </section>
  );
}
