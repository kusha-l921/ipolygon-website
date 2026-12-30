import type { ComponentType } from "react";
import {
  CTABanner,
  FeatureCardsGrid,
  ImageTextSplit,
  RichTextBlock,
  SectionHeading,
  SpacerBlock,
} from "@/components/blocks/GenericBlocks";
import { ClosingCtaSection } from "@/components/home/ClosingCtaSection";
import type { BlockName, BlockProps } from "@/lib/studio/blocks";

/** What each block looks like. Every page has its own file here, so visitors download only that page's sections. */
export type Views = { [N in BlockName]: ComponentType<BlockProps<N>> };

/** Blocks that can stand on several pages. */
export const sharedViews = {
  ClosingCtaSection,
  SectionHeading,
  RichTextBlock,
  FeatureCardsGrid,
  ImageTextSplit,
  CTABanner,
  SpacerBlock,
} satisfies Partial<Views>;
