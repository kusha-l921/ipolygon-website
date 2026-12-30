import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { ScaleIn } from "@/components/motion/ScaleIn";
import { ButtonLink } from "@/components/ui/Button";
import { AmbientVideo } from "@/components/ui/AmbientVideo";
import type { BlockProps } from "@/lib/studio/blocks";

const above = { none: "", medium: "pt-20 lg:pt-28", large: "pt-24 lg:pt-32" };

export function ClosingCtaSection(p: BlockProps<"ClosingCtaSection">) {
  return (
    <section data-part="Approach" className={`px-3 pb-24 sm:px-6 lg:pb-32 ${above[p.space]}`}>
      <ScaleIn className="relative mx-auto max-w-7xl overflow-hidden round-32 on-dark bg-navy-deep px-6 py-20 text-center text-cream lg:py-28">
        <div aria-hidden className="absolute inset-0">
          <AmbientVideo name={p.film} />
          <div className="absolute inset-0 bg-radial from-navy-deep/85 to-navy-deep/20 to-80%" />
        </div>
        <div className="relative">
          <MaskedHeading text={p.heading} tint={p.ending} className="text-[42px] sm:text-[64px]" />
          <p className="mx-auto mt-5 max-w-[46ch] text-lg leading-relaxed text-cream/80">{p.sub}</p>
          <div className="mt-9">
            <ButtonLink href={p.link}>{p.button}</ButtonLink>
          </div>
        </div>
      </ScaleIn>
    </section>
  );
}
