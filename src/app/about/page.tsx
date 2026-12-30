import type { Metadata } from "next";
import { about, stats } from "@/data/siteContent";
import { ClosingCtaSection } from "@/components/home/ClosingCtaSection";
import { PageHero } from "@/components/layout/PageHero";
import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { Reveal } from "@/components/motion/Reveal";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { CountUp } from "@/components/ui/CountUp";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "iPolygon is a digital marketing team in Mumbai that keeps marketing simple and focused on real customers.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero picture="aboutHero" label={about.eyebrow} title={about.heading} />

      <section className="px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-[1296px]">
          <p className="mx-auto max-w-[44ch] text-center font-serif text-[23px] leading-[1.45] tracking-[-0.015em] text-pretty sm:text-[30px]">
            {about.body}
          </p>
          <Reveal className="relative mt-16 aspect-[4/3] overflow-hidden rounded-[32px] sm:aspect-[2/1] lg:mt-24">
            <EditorialImage
              name="loft"
              alt="People talking at tables in a bright loft studio with tall windows"
              sizes="(min-width: 1296px) 1296px, 92vw"
              drift
            />
          </Reveal>
          <div className="mt-4 grid gap-4 lg:mt-6 lg:grid-cols-2 lg:gap-6">
            {[
              { title: "Our mission", text: about.mission, look: "bg-cream text-ink", lit: false },
              { title: "Our vision", text: about.vision, look: "bg-navy-deep text-cream", lit: true },
            ].map((b, i) => (
              <Reveal
                key={b.title}
                delay={i * 0.08}
                className={`relative overflow-hidden rounded-[28px] p-7 sm:p-10 lg:p-12 ${b.look}`}
              >
                {b.lit && (
                  <>
                    <EditorialImage name="vision" sizes="(min-width: 1024px) 640px, 92vw" />
                    <div className="absolute inset-0 bg-navy-deep/70" />
                  </>
                )}
                <h2 className="relative text-[17px] font-semibold">{b.title}</h2>
                <p className="relative mt-6 font-serif text-[25px] leading-[1.32] tracking-[-0.015em] sm:text-[30px]">
                  {b.text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-deep px-5 py-24 text-cream sm:px-8 lg:py-32">
        <div className="mx-auto max-w-[1296px]">
          <MaskedHeading text="Real reach. Real businesses. Real growth." className="text-[40px] sm:text-[52px]" />
          <dl className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-3">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08} className="flex flex-col border-t border-line-dark pt-6">
                <dt className="order-2 mt-3 font-semibold">
                  {s.label}
                  <span className="mt-1 block font-normal text-slate-light">{s.note}</span>
                </dt>
                <dd className="display text-[72px] leading-none lg:text-[112px]">
                  <CountUp value={s.value} suffix={s.suffix} />
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <div className="pt-24 lg:pt-32">
        <ClosingCtaSection />
      </div>
    </>
  );
}
