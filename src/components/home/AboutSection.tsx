import { ChartColumn, Layers, MessageCircle } from "lucide-react";
import { about } from "@/data/siteContent";
import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { EditorialImage } from "@/components/ui/EditorialImage";

const looks = [
  { icon: ChartColumn, picture: "numbers", badge: "bg-accent text-cream" },
  { icon: Layers, picture: "oneRoof", badge: "border border-accent-line bg-accent-wash text-accent" },
  { icon: MessageCircle, picture: "simple", badge: "bg-moss text-paper" },
] as const;

export function AboutSection() {
  return (
    <section className="bg-cream py-24 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:px-6 lg:grid-cols-12 lg:gap-6">
        <Reveal className="flex flex-col justify-between gap-10 rounded-[28px] panel p-7 sm:p-8 lg:col-span-7 lg:p-12">
          <div>
            <p className="label text-accent">{about.eyebrow}</p>
            <MaskedHeading
              text={about.heading}
              tint="real business."
              className="mt-5 max-w-[15ch] text-[40px] sm:text-[56px] lg:text-[60px]"
            />
          </div>
          <div className="relative min-h-60 flex-1 overflow-hidden rounded-[18px] sm:min-h-80">
            <EditorialImage
              name="studio"
              alt="Sunlit creative studio with a long white work table, plants and tall windows"
              sizes="(min-width: 1024px) 620px, 92vw"
              drift
            />
          </div>
          <div>
            <p className="max-w-[60ch] text-lg lg:text-[19px] leading-relaxed text-pretty text-muted">{about.body}</p>
            <div className="mt-8">
              <ButtonLink href="/about" variant="dark">
                Read More About Us
              </ButtonLink>
            </div>
          </div>
        </Reveal>
        <div className="flex flex-col gap-4 lg:col-span-5">
          {about.values.map((v, i) => {
            const { icon: Icon, picture, badge } = looks[i];
            return (
              <Reveal
                key={v.title}
                delay={i * 0.1}
                className="relative flex flex-1 flex-col justify-between gap-8 overflow-hidden rounded-[28px] bg-navy-deep p-7 text-cream"
              >
                <EditorialImage
                  name={picture}
                  sizes="(min-width: 1024px) 480px, 92vw"
                  className="object-[50%_35%]"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#0F1722]/90 via-[#0F1722]/65 to-[#0F1722]/35" />
                <span className={`relative grid size-11 shrink-0 place-items-center rounded-[14px] ${badge}`}>
                  <Icon aria-hidden size={21} />
                </span>
                <div className="relative">
                  <h3 className="font-serif text-[28px] leading-tight tracking-[-0.02em]">{v.title}</h3>
                  <p className="mt-2 leading-relaxed text-cream/85">{v.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
