import { AboutSection } from "@/components/home/AboutSection";
import { ApproachSplitSection } from "@/components/home/ApproachSplitSection";
import { ClosingCtaSection } from "@/components/home/ClosingCtaSection";
import { HeroSection } from "@/components/home/HeroSection";
import { ReachSection } from "@/components/home/ReachSection";
import { RevolutionSection } from "@/components/home/RevolutionSection";
import { ServicesDeckSection } from "@/components/home/ServicesDeckSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesDeckSection />
      <RevolutionSection />
      <ReachSection />
      <AboutSection />
      <ApproachSplitSection />
      <ClosingCtaSection />
    </>
  );
}
