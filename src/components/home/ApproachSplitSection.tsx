import { approach } from "@/data/siteContent";
import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { ScrollStory } from "@/components/motion/ScrollStory";

export function ApproachSplitSection() {
  return (
    <section className="bg-paper px-5 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="label text-center text-accent">{approach.eyebrow}</p>
        <MaskedHeading
          text={approach.heading}
          tint="feel complicated."
          className="mx-auto mt-5 mb-14 max-w-[16ch] text-center text-[40px] sm:text-[56px] lg:mb-16"
        />
        <ScrollStory items={approach.items} />
      </div>
    </section>
  );
}
