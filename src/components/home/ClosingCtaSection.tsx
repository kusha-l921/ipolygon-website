import { closing, company } from "@/data/siteContent";
import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { ScaleIn } from "@/components/motion/ScaleIn";
import { ButtonLink } from "@/components/ui/Button";
import { AmbientVideo } from "@/components/ui/AmbientVideo";

export function ClosingCtaSection() {
  return (
    <section className="px-3 pb-24 sm:px-6 lg:pb-32">
      <ScaleIn className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] on-dark bg-navy-deep px-6 py-20 text-center text-cream lg:py-28">
        <div aria-hidden className="absolute inset-0">
          <AmbientVideo name="cta" />
          <div className="absolute inset-0 bg-radial from-navy-deep/85 to-navy-deep/20 to-80%" />
        </div>
        <div className="relative">
          <MaskedHeading text={closing.heading} tint="grow your business?" className="text-[42px] sm:text-[64px]" />
          <p className="mx-auto mt-5 max-w-[46ch] text-lg leading-relaxed text-cream/80">{closing.sub}</p>
          <div className="mt-9">
            <ButtonLink href="/contact">Contact Us</ButtonLink>
          </div>
          <p className="mt-8 flex flex-col items-center justify-center gap-x-4 gap-y-2 text-cream/80 sm:flex-row">
            <a href={`mailto:${company.email}`} className="transition-colors hover:text-cream">
              {company.email}
            </a>
            <span aria-hidden className="hidden sm:inline">
              •
            </span>
            <a href={company.phoneHref} className="transition-colors hover:text-cream">
              {company.phone}
            </a>
          </p>
        </div>
      </ScaleIn>
    </section>
  );
}
