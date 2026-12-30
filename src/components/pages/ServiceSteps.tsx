import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { ScrollStory, type StoryItem } from "@/components/motion/ScrollStory";
import { scenes } from "@/components/visuals/scenes";
import type { Scene } from "@/components/visuals/Showcase";
import type { BlockProps } from "@/lib/studio/blocks";

type Step = { title: string; text: string; show: string };
type More = BlockProps<"MarketingStepsSection">["more"];

const step = ({ title, text, show }: Step, scene: Scene) => ({ title, text, show, scene });

/** The steps switched on, then the added ones. With nothing left, all of them stay. */
function shown(steps: (Step & { scene: Scene })[], more: More): StoryItem[] {
  const added = more.map(({ title, text, picture, chip }) => ({ title, text, scene: { picture, chip } }));
  const kept = [...steps.filter((s) => s.show === "yes"), ...added];
  return (kept.length ? kept : steps).map(({ title, text, scene }) => ({ title, text, scene }));
}

function Steps({ heading, items, about }: { heading: string; items: StoryItem[]; about?: { label: string; text: string } }) {
  return (
    <section id={about && "social-media"} className={`px-5 py-20 sm:px-6 lg:py-28 ${about ? "bg-cream" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center lg:mb-16">
          {about && <p className="mb-4 font-semibold text-accent">{about.label}</p>}
          <MaskedHeading text={heading} className="mx-auto max-w-[18ch] text-[40px] sm:text-[56px]" />
          {about && <p className="mx-auto mt-5 max-w-[56ch] text-lg leading-relaxed text-muted">{about.text}</p>}
        </div>
        <ScrollStory items={items} />
      </div>
    </section>
  );
}

export function MarketingStepsSection({ heading, step1, step2, step3, step4, more }: BlockProps<"MarketingStepsSection">) {
  const steps = [
    step(step1, scenes.photo(step1.scene)),
    step(step2, scenes.search(step2.scene)),
    step(step3, scenes.test(step3.scene)),
    step(step4, scenes.photo(step4.scene)),
  ];
  return <Steps heading={heading} items={shown(steps, more)} />;
}

/** The header, the footer and the homepage link to this section, so it always answers to #social-media. */
export function SocialMediaSection({ label, heading, text, step1, step2, step3, more }: BlockProps<"SocialMediaSection">) {
  const steps = [
    step(step1, scenes.week(step1.scene)),
    step(step2, scenes.post(step2.scene)),
    step(step3, scenes.chat(step3.scene)),
  ];
  return <Steps heading={heading} about={{ label, text }} items={shown(steps, more)} />;
}

export function DesigningStepsSection({ heading, step1, step2, step3, more }: BlockProps<"DesigningStepsSection">) {
  const steps = [
    step(step1, scenes.photo(step1.scene)),
    step(step2, scenes.brand(step2.scene)),
    step(step3, scenes.fan(step3.scene)),
  ];
  return <Steps heading={heading} items={shown(steps, more)} />;
}
