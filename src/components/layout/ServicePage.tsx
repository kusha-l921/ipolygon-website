import { services, type Service, type ServiceId } from "@/data/siteContent";
import { ClosingCtaSection } from "@/components/home/ClosingCtaSection";
import { PageHero } from "@/components/layout/PageHero";
import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { ScrollStory } from "@/components/motion/ScrollStory";

export function getService(id: ServiceId) {
  return services.find((s) => s.id === id)!;
}

function Story({ service, id, tinted = false }: { service: Service; id?: string; tinted?: boolean }) {
  return (
    <section id={id} className={`px-5 py-20 sm:px-6 lg:py-28 ${tinted ? "bg-cream" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center lg:mb-16">
          {id && <p className="mb-4 font-semibold text-accent">{service.name}</p>}
          <MaskedHeading
            text={id ? service.headline : service.itemsHeading}
            className="mx-auto max-w-[18ch] text-[40px] sm:text-[56px]"
          />
          {id && <p className="mx-auto mt-5 max-w-[56ch] text-lg leading-relaxed text-muted">{service.copy}</p>}
        </div>
        <ScrollStory items={service.items} />
      </div>
    </section>
  );
}

/** `also` adds a second service further down the same page. */
export function ServicePage({ id, also }: { id: ServiceId; also?: ServiceId }) {
  const service = getService(id);
  return (
    <>
      <PageHero
        picture={id === "designing" ? "designBanner" : "marketingBanner"}
        light={id === "designing"}
        label={service.name}
        title={service.headline}
        text={service.copy}
      />
      <Story service={service} />
      {also && <Story service={getService(also)} id={also} tinted />}
      <div className={also ? "pt-20 lg:pt-28" : ""}>
        <ClosingCtaSection />
      </div>
    </>
  );
}
