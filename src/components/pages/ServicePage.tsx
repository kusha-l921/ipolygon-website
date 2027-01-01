import Link from "next/link";
import { Zap } from "lucide-react";
import { ClosingCtaSection } from "@/components/home/ClosingCtaSection";
import { PageIntro } from "@/components/layout/PageIntro";
import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Arrow, ButtonLink } from "@/components/ui/Button";
import { ServiceVisual } from "@/components/visuals/ServiceVisual";
import { groupHref, serviceHref, type GtmGroup, type GtmService } from "@/lib/gtm-services";
import { closingProps } from "@/lib/studio/blocks";
import { resolve } from "@/lib/studio/schema";
import { serviceIcons } from "./serviceIcons";

const phases = ["Audit", "Execute", "Compound"];
const heading = "text-[38px] sm:text-[50px]";

function Breadcrumb({ group, service }: { group: GtmGroup; service: GtmService }) {
  const parents = [
    { href: "/services", name: "Services" },
    { href: groupHref(group), name: group.name },
  ];
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[15px] font-medium">
        {parents.map((l) => (
          <li key={l.href} className="flex items-center gap-2.5 text-muted">
            <Link href={l.href} className="transition-colors hover:text-ink">
              {l.name}
            </Link>
            <span aria-hidden>/</span>
          </li>
        ))}
        <li aria-current="page">{service.name}</li>
      </ol>
    </nav>
  );
}

/** Every service page. All of its words come from lib/gtm-services.ts. */
export function ServicePage({ group, service }: { group: GtmGroup; service: GtmService }) {
  const siblings = group.services.filter((s) => s !== service);
  const [, icons] = serviceIcons[service.slug];
  return (
    <>
      <PageIntro
        label={<Breadcrumb group={group} service={service} />}
        title={service.headline}
        accent={service.accent}
        text={service.promise}
        art={<ServiceVisual slug={service.slug} />}
      >
        <ButtonLink href="/contact">Book a Call</ButtonLink>
        <ButtonLink href="/services" variant="light" arrow={false}>
          All Services
        </ButtonLink>
      </PageIntro>

      <section className="border-y border-edge bg-band px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1296px]">
          <MaskedHeading text="What we deliver." tint="deliver." className={`blue-tint ${heading}`} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {service.included.map((item, i) => {
              const Icon = icons[i];
              return (
                <li key={item.title}>
                  <Reveal delay={i * 0.06} className="h-full round-20 border border-edge bg-card p-6">
                    <Icon aria-hidden size={26} strokeWidth={1.7} className="text-accent" />
                    <h3 className="mt-6 font-serif text-[23px] leading-tight tracking-[-0.02em]">{item.title}</h3>
                    <p className="mt-2.5 text-[16px] leading-relaxed text-muted">{item.text}</p>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1296px]">
          <MaskedHeading text="How we run it." tint="run it." className={`blue-tint ${heading}`} />
          <ol className="relative mt-12 grid gap-10 lg:grid-cols-3 lg:gap-12">
            {service.steps.map((s, i) => (
              <li key={s.title} className="relative max-lg:pl-16">
                {/* The line that joins this step to the next. */}
                {i < service.steps.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute bg-accent max-lg:top-12 max-lg:-bottom-10 max-lg:left-[21px] max-lg:w-0.5 lg:top-[21px] lg:-right-12 lg:left-11 lg:h-0.5"
                  />
                )}
                <span className="grid size-11 place-items-center rounded-full bg-accent font-mono text-[14px] text-white max-lg:absolute max-lg:top-0 max-lg:left-0">
                  0{i + 1}
                </span>
                <p className="text-[15px] font-semibold text-accent lg:mt-6">{phases[i]}</p>
                <h3 className="mt-1.5 font-serif text-[27px] leading-tight tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-3 max-w-[40ch] text-[17px] leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-14 flex items-start gap-4 round-20 bg-accent-wash p-6 text-[17px] leading-relaxed sm:p-7">
            <Zap aria-hidden size={20} className="mt-1 shrink-0 fill-accent text-accent" />
            <span>
              <strong className="font-semibold text-accent">Where AI helps.</strong> {service.edge}
            </span>
          </p>
        </div>
      </section>

      <section className="px-5 pb-20 sm:px-8 lg:pb-24">
        <div className="mx-auto grid max-w-[1296px] gap-6 border-t border-edge pt-10 lg:grid-cols-12 lg:items-start lg:gap-10">
          <p className="lg:col-span-4">
            <span className="block text-[15px] text-muted">Works best with the rest of</span>
            <Link href={groupHref(group)} className="font-serif text-[28px] leading-tight tracking-[-0.02em] transition-colors hover:text-accent">
              {group.name}
            </Link>
          </p>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {siblings.map((s) => {
              const [Icon] = serviceIcons[s.slug];
              return (
                <li key={s.slug}>
                  <Link
                    href={serviceHref(s)}
                    className="group flex h-full items-center gap-4 round-18 border border-edge bg-card p-4 pr-5 transition-colors duration-200 hover:border-accent"
                  >
                    <span className="grid size-11 shrink-0 place-items-center round-12 bg-accent-wash text-accent">
                      <Icon aria-hidden size={20} strokeWidth={1.8} />
                    </span>
                    <span className="flex-1">
                      <span className="block font-semibold">{s.name}</span>
                      <span className="mt-0.5 block text-[14px] leading-snug text-muted">{s.covers}</span>
                    </span>
                    <span className="shrink-0 text-accent">
                      <Arrow />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <ClosingCtaSection {...resolve(closingProps)} />
    </>
  );
}
