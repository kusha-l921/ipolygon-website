import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { ScaleIn } from "@/components/motion/ScaleIn";
import { ButtonLink } from "@/components/ui/Button";
import type { BlockProps } from "@/lib/studio/blocks";

type Props = BlockProps<"ClosingCtaSection">;

const above = { none: "", medium: "pt-20 lg:pt-28", large: "pt-24 lg:pt-32" };

const corners = [
  "top-5 left-5 border-t-2 border-l-2 rounded-tl-lg sm:top-7 sm:left-7",
  "top-5 right-5 border-t-2 border-r-2 rounded-tr-lg sm:top-7 sm:right-7",
  "bottom-5 left-5 border-b-2 border-l-2 rounded-bl-lg sm:bottom-7 sm:left-7",
  "bottom-5 right-5 border-b-2 border-r-2 rounded-br-lg sm:bottom-7 sm:right-7",
];

function Buttons({ p, dark }: { p: Props; dark: boolean }) {
  return (
    <>
      <ButtonLink href={p.link}>{p.button}</ButtonLink>
      {p.button2 && (
        <ButtonLink href={p.link2} variant={dark ? "outline" : "light"} arrow={false}>
          {p.button2}
        </ButtonLink>
      )}
    </>
  );
}

/** A dark panel with a live point at its heart. */
const Panel = ({ p }: { p: Props }) => (
  <ScaleIn className="on-dark relative mx-auto max-w-7xl overflow-hidden round-32 bg-navy-deep px-6 py-20 text-center text-cream shadow-[0_40px_70px_-34px_rgb(15_23_42/0.55)] sm:py-24 lg:py-28">
    <div aria-hidden className="absolute inset-0">
      <div className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.13)_1px,transparent_1.2px)] bg-size-[24px_24px]" />
      <div className="absolute inset-0 bg-radial from-navy-deep from-30% to-navy-deep/0 to-75%" />
      <div className="absolute inset-x-0 bottom-0 h-1.5 bg-accent" />
      {corners.map((place) => (
        <span key={place} className={`absolute size-7 border-accent sm:size-10 ${place}`} />
      ))}
    </div>
    <div className="relative">
      <span aria-hidden className="relative mx-auto mb-9 grid size-4 place-items-center">
        <span className="pulse-ring absolute size-9 rounded-full border-2 border-accent-soft editing:hidden" />
        <span className="pulse-ring absolute size-9 rounded-full border-2 border-accent-soft [animation-delay:1.2s] editing:hidden" />
        <span className="size-2.5 rounded-full bg-accent-soft" />
      </span>
      <p className="label text-[#a9c0ff]">{p.eyebrow}</p>
      <MaskedHeading text={p.heading} tint={p.ending} className="blue-tint mx-auto mt-4 max-w-[17ch] text-[40px] sm:text-[60px] lg:text-[68px]" />
      <p className="mx-auto mt-5 max-w-[48ch] text-lg leading-relaxed text-balance text-cream/80">{p.sub}</p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Buttons p={p} dark />
      </div>
    </div>
  </ScaleIn>
);

/** The same invitation as a light strip. */
const Strip = ({ p }: { p: Props }) => (
  <ScaleIn className="slab relative mx-auto flex max-w-[1296px] flex-col items-start gap-8 overflow-hidden round-28 p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-12">
    <span aria-hidden className="absolute inset-y-0 left-0 w-1.5 bg-accent" />
    <div>
      <p className="label text-accent">{p.eyebrow}</p>
      <MaskedHeading text={p.heading} tint={p.ending} className="blue-tint mt-3 text-[34px] sm:text-[46px]" />
      <p className="mt-3 max-w-[56ch] text-[17px] leading-relaxed text-muted">{p.sub}</p>
    </div>
    <div className="flex shrink-0 flex-wrap gap-3">
      <Buttons p={p} dark={false} />
    </div>
  </ScaleIn>
);

export function ClosingCtaSection(p: Props) {
  return (
    <section data-part="Approach" className={`px-3 pb-24 sm:px-6 lg:pb-32 ${above[p.space]}`}>
      {p.look === "light" ? <Strip p={p} /> : <Panel p={p} />}
    </section>
  );
}
