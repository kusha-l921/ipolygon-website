import { AboutSection } from "@/components/home/AboutSection";
import { ApproachSplitSection } from "@/components/home/ApproachSplitSection";
import { HeroSection } from "@/components/home/HeroSection";
import { ReachSection } from "@/components/home/ReachSection";
import { RevolutionSection } from "@/components/home/RevolutionSection";
import { ServicesDeckSection } from "@/components/home/ServicesDeckSection";
import type { Views } from "./shared";

export const homeViews = {
  HeroSection,
  CardSwipeServicesSection: ServicesDeckSection,
  CircularRevolutionSection: RevolutionSection,
  DotMatrixReachSection: ReachSection,
  AboutBentoSection: AboutSection,
  PinnedApproachSection: ApproachSplitSection,
} satisfies Partial<Views>;
