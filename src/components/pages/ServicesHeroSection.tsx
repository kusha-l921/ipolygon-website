import { PageIntro } from "@/components/layout/PageIntro";
import type { BlockProps } from "@/lib/studio/blocks";

export const ServicesHeroSection = (p: BlockProps<"ServicesHeroSection">) => (
  <PageIntro label={<p className="label">{p.label}</p>} title={p.title} accent={p.ending} text={p.text} />
);
