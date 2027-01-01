import { MapPin } from "lucide-react";
import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { PlaceVisual } from "@/components/visuals/PageVisuals";
import type { BlockProps } from "@/lib/studio/blocks";

export function AboutPlaceSection(p: BlockProps<"AboutPlaceSection">) {
  return (
    <section className="border-t border-edge bg-band px-5 py-20 sm:px-8 lg:py-28">
      <Reveal className="mx-auto max-w-[1296px]">
        <div className="slab grid items-center gap-10 round-32 p-5 sm:p-8 lg:grid-cols-2 lg:gap-14 lg:p-10">
          <PlaceVisual />
          <div className="max-lg:px-1 max-lg:pb-3">
            <p className="label text-accent">{p.eyebrow}</p>
            <MaskedHeading text={p.heading} tint={p.ending} className="blue-tint mt-4 max-w-[14ch] text-[38px] sm:text-[50px]" />
            <address className="mt-6 flex max-w-[40ch] gap-3 text-[17px] leading-relaxed text-muted not-italic">
              <MapPin aria-hidden size={20} className="mt-1 shrink-0 text-accent" />
              {p.address}
            </address>
            <div className="mt-8">
              <ButtonLink href={p.link}>{p.button}</ButtonLink>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
