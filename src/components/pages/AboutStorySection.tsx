import { Reveal } from "@/components/motion/Reveal";
import { EditorialImage } from "@/components/ui/EditorialImage";
import type { BlockProps } from "@/lib/studio/blocks";

const card = "relative overflow-hidden round-28 p-7 sm:p-10 lg:p-12";
const words = "relative mt-6 font-serif text-[25px] leading-[1.32] tracking-[-0.015em] sm:text-[30px]";

export function AboutStorySection({ body, picture, mission, vision }: BlockProps<"AboutStorySection">) {
  return (
    <section className="px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-[1296px]">
        <p className="mx-auto max-w-[44ch] text-center font-serif text-[23px] leading-[1.45] tracking-[-0.015em] text-pretty sm:text-[30px]">
          {body}
        </p>
        <Reveal className="relative mt-16 aspect-[4/3] overflow-hidden round-32 sm:aspect-[2/1] lg:mt-24">
          <EditorialImage name={picture} sizes="(min-width: 1296px) 1296px, 92vw" drift />
        </Reveal>
        <div className="mt-4 grid gap-4 lg:mt-6 lg:grid-cols-2 lg:gap-6">
          <Reveal className={`${card} bg-cream text-ink`}>
            <h2 className="relative text-[17px] font-semibold">{mission.title}</h2>
            <p className={words}>{mission.text}</p>
          </Reveal>
          <Reveal delay={0.08} className={`${card} bg-navy-deep text-cream`}>
            <EditorialImage name={vision.picture} sizes="(min-width: 1024px) 640px, 92vw" />
            <div className="absolute inset-0 bg-navy-deep/70" />
            <h2 className="relative text-[17px] font-semibold">{vision.title}</h2>
            <p className={words}>{vision.text}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
