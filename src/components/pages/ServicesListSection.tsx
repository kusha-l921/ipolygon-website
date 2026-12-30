import { Check } from "lucide-react";
import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { scenes } from "@/components/visuals/scenes";
import { Showcase } from "@/components/visuals/Showcase";
import type { BlockProps } from "@/lib/studio/blocks";

export function ServicesListSection({ first, second, third }: BlockProps<"ServicesListSection">) {
  const rows = [
    { ...first, scene: scenes.flow(first.scene) },
    { ...second, scene: scenes.post(second.scene) },
    { ...third, scene: scenes.brand(third.scene) },
  ];
  return (
    <section className="px-5 py-20 sm:px-8 lg:py-28">
      <ul className="mx-auto max-w-[1296px]">
        {rows.map((s, i) => (
          <li key={i} className="grid items-center gap-9 py-10 lg:grid-cols-2 lg:gap-20 lg:py-14">
            <div className={i % 2 ? "lg:order-2" : ""}>
              <MaskedHeading text={s.name} className="text-[40px] sm:text-[52px]" />
              <p className="mt-5 max-w-[52ch] text-[17px] leading-relaxed text-muted">{s.copy}</p>
              <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {s.points.map((point, p) => (
                  <li key={p} className="flex items-center gap-2.5 text-[16px]">
                    <Check aria-hidden size={17} strokeWidth={3} className="shrink-0 text-accent" />
                    {point.text}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <ButtonLink href={s.link} variant="dark">
                  {s.button}
                  <span className="sr-only"> about {s.name}</span>
                </ButtonLink>
              </div>
            </div>
            <Reveal className="relative aspect-[10/9] overflow-hidden round-32 lg:aspect-[6/5]">
              <Showcase scene={s.scene} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
