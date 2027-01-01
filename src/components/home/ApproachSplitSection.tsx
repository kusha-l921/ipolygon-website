import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { ScrollStory } from "@/components/motion/ScrollStory";
import type { BlockProps } from "@/lib/studio/blocks";
import { ApproachVisual } from "./ApproachVisual";

export function ApproachSplitSection(p: BlockProps<"PinnedApproachSection">) {
  return (
    <section data-part="Approach" className="bg-paper px-5 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="label text-center text-accent">{p.eyebrow}</p>
        <MaskedHeading
          text={p.heading}
          tint={p.ending}
          className="mx-auto mt-5 mb-14 max-w-[16ch] text-center text-[40px] sm:text-[56px] lg:mb-16 [&_.tint]:text-accent [&_.tint]:italic"
        />
        <ScrollStory
          items={p.steps.map(({ drawing, text, ...step }, i) => ({
            ...step,
            // A joiner before each long dash, so no line starts with one.
            text: text.replaceAll("—", "\u2060—"),
            art: <ApproachVisual drawing={drawing} index={i} />,
          }))}
        />
      </div>
    </section>
  );
}
