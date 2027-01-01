import { Zap } from "lucide-react";
import { PillarVisual } from "@/components/home/PillarVisual";
import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { Reveal } from "@/components/motion/Reveal";
import { gtmGroups } from "@/lib/gtm-services";
import type { BlockProps } from "@/lib/studio/blocks";
import { PillarJump } from "./PillarJump";
import { ServiceCard } from "./ServiceCard";

/** The four pillars, each at its own address (#gtm-visibility and so on), with all of their services. */
export function ServicesListSection(p: BlockProps<"ServicesListSection">) {
  return (
    <div className="relative">
      <PillarJump />
      {gtmGroups.map((g, i) => {
        const { name, headline, text, edge } = p[g.key];
        return (
          <section
            key={g.key}
            id={g.slug}
            className={`scroll-mt-16 px-5 py-20 sm:px-8 lg:py-24 ${i % 2 ? "border-y border-edge bg-band" : "bg-paper"} ${i ? "" : "pt-16 lg:pt-20"}`}
          >
            <div className="mx-auto max-w-[1296px]">
              <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-7">
                  <p className="font-semibold text-accent">
                    0{i + 1} · {name}
                  </p>
                  <MaskedHeading text={headline} className="mt-4 max-w-[17ch] text-[38px] sm:text-[52px]" />
                  <p className="mt-5 max-w-[50ch] text-lg leading-relaxed text-pretty text-muted">{text}</p>
                  <p className="mt-6 flex max-w-[50ch] gap-2.5 text-[15px] leading-snug font-medium">
                    <Zap aria-hidden size={17} className="mt-px shrink-0 fill-accent text-accent" />
                    <span>Powered by {edge}</span>
                  </p>
                </div>
                <Reveal className="mx-auto w-full max-w-[330px] px-2.5 lg:col-span-5">
                  <PillarVisual pillar={g.key} cutout="" />
                </Reveal>
              </div>
              <ul className={`mt-12 grid gap-5 lg:mt-14 ${g.services.length === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"}`}>
                {g.services.map((s, n) => (
                  <li key={s.slug}>
                    <Reveal delay={n * 0.07} className="h-full">
                      <ServiceCard service={s} />
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}
    </div>
  );
}
