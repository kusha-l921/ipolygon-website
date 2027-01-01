import { HeroShell } from "@/components/motion/HeroShell";
import { ButtonLink } from "@/components/ui/Button";
import { gtmGroups } from "@/lib/gtm-services";
import type { BlockProps } from "@/lib/studio/blocks";
import { GtmEngine } from "./GtmEngine";

export function HeroSection(p: BlockProps<"HeroSection">) {
  const pillars = gtmGroups.map(({ key, short, services }) => ({
    key,
    short,
    services: services.map((s) => ({ name: s.name, slug: s.slug })),
  }));
  return (
    <HeroShell
      className="flex min-h-[100dvh] w-full items-center px-5 pt-28 pb-14 sm:px-8 lg:px-10 lg:pt-24 lg:pb-10 editing:min-h-[720px]"
      part="Intro"
      light
      tall
    >
      <div className="mx-auto grid max-w-[1320px] items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
        <div className="lg:col-span-6">
          <h1 className="display text-[min(11.4vw,3.5rem)] leading-[1.02] sm:text-[64px] lg:text-[clamp(50px,5.1vw,76px)]">
            {[p.lineOne, p.accent, p.lineThree].map((line, i) => (
              <span key={i} className="line-mask">
                <span className="line-rise" style={{ animationDelay: `${i * 90}ms` }}>
                  {i === 1 ? <em className="text-accent">{line}</em> : line}{" "}
                </span>
              </span>
            ))}
          </h1>
          <p className="rise mt-6 max-w-[34rem] text-[17px] leading-relaxed text-pretty text-muted [animation-delay:220ms] sm:text-[19px]">
            {p.tagline}
          </p>
          <div className="rise mt-8 flex flex-wrap gap-3 [animation-delay:300ms]">
            <ButtonLink href={p.mainLink}>{p.mainButton}</ButtonLink>
            <ButtonLink href={p.secondLink} variant="light" arrow={false}>
              {p.secondButton}
            </ButtonLink>
          </div>
        </div>
        <div className="rise min-w-0 [animation-delay:260ms] lg:col-span-6">
          <GtmEngine pillars={pillars} />
        </div>
      </div>
    </HeroShell>
  );
}
