import type { Metadata } from "next";
import { Check } from "lucide-react";
import { services, servicesIntro } from "@/data/siteContent";
import { ClosingCtaSection } from "@/components/home/ClosingCtaSection";
import { PageHero } from "@/components/layout/PageHero";
import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Showcase } from "@/components/visuals/Showcase";

export const metadata: Metadata = { title: "Services", description: servicesIntro.sub };

export default function ServicesPage() {
  return (
    <>
      <PageHero picture="servicesHero" label="SERVICES" title={servicesIntro.heading} text={servicesIntro.sub} />
      <section className="px-5 py-20 sm:px-8 lg:py-28">
        <ul className="mx-auto max-w-[1296px]">
          {services.map((s, i) => (
            <li key={s.id} className="grid items-center gap-9 py-10 lg:grid-cols-2 lg:gap-20 lg:py-14">
              <div className={i % 2 ? "lg:order-2" : ""}>
                <MaskedHeading text={s.name} className="text-[40px] sm:text-[52px]" />
                <p className="mt-5 max-w-[52ch] text-[17px] leading-relaxed text-muted">{s.copy}</p>
                <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {s.items.map((item) => (
                    <li key={item.title} className="flex items-center gap-2.5 text-[16px]">
                      <Check aria-hidden size={17} strokeWidth={3} className="shrink-0 text-accent" />
                      {item.title}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <ButtonLink href={s.href} variant="dark">
                    Learn More<span className="sr-only"> about {s.name}</span>
                  </ButtonLink>
                </div>
              </div>
              <Reveal className="relative aspect-[10/9] overflow-hidden rounded-[32px] lg:aspect-[6/5]">
                <Showcase name={s.pageVisual} />
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
      <ClosingCtaSection />
    </>
  );
}
