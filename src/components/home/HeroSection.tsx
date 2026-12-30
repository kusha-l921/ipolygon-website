import { preload } from "react-dom";
import { films } from "@/lib/media";
import type { BlockProps } from "@/lib/studio/blocks";
import { AmbientVideo } from "@/components/ui/AmbientVideo";
import { HeroShell } from "@/components/motion/HeroShell";
import { ButtonLink } from "@/components/ui/Button";

export function HeroSection(p: BlockProps<"HeroSection">) {
  preload(films[p.film].poster, { as: "image", fetchPriority: "high" });
  return (
    <HeroShell
      backdrop={
        <>
          <AmbientVideo name={p.film} className="max-md:object-[27%_50%]" />
          <div className="absolute inset-0 bg-navy-deep/30 md:hidden" />
          <div className="absolute inset-0 bg-radial from-navy-deep/70 to-navy-deep/0 to-75%" />
        </>
      }
      className="flex h-screen min-h-[100dvh] editing:h-[720px] editing:min-h-0 w-full flex-col items-center justify-center px-6 text-center"
      under="bg-cream"
      part="Intro"
    >
      <h1 className="display text-[min(7.9vw,3rem)] leading-[1.03] whitespace-nowrap sm:text-6xl lg:text-[76px]">
        <span className="line-mask">
          <span className="line-rise">{p.titleTop}</span>
        </span>{" "}
        <span className="line-mask">
          <span className="line-rise [animation-delay:100ms]">
            {p.titleBottom} <em className="text-accent-soft">{p.titleAccent}</em>
          </span>
        </span>
      </h1>
      <p className="rise mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-cream/80 [animation-delay:220ms] sm:text-xl">
        {p.sub}
      </p>
      <div className="rise mt-10 flex flex-wrap justify-center gap-3 [animation-delay:320ms]">
        <ButtonLink href={p.link}>{p.button}</ButtonLink>
        <ButtonLink href={p.secondLink} variant="outline" arrow={false}>
          {p.secondButton}
        </ButtonLink>
      </div>
    </HeroShell>
  );
}
