import { PageIntro } from "@/components/layout/PageIntro";
import { ButtonLink } from "@/components/ui/Button";
import { TimelineVisual } from "@/components/visuals/PageVisuals";
import type { BlockProps } from "@/lib/studio/blocks";

export const AboutHeroSection = (p: BlockProps<"AboutHeroSection">) => (
  <PageIntro label={<p className="label">{p.label}</p>} title={p.title} accent={p.ending} text={p.text} art={<TimelineVisual />}>
    <ButtonLink href={p.link}>{p.button}</ButtonLink>
  </PageIntro>
);
