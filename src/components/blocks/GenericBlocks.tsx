import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { EditorialImage } from "@/components/ui/EditorialImage";
import type { BlockProps } from "@/lib/studio/blocks";

/* Simple blocks that can stand on any page, in the same style as the sections around them. */

const backgrounds = { paper: "", cream: "bg-cream", navy: "on-dark bg-navy-deep text-cream" };
const quiet = { paper: "text-muted", cream: "text-muted", navy: "text-cream/80" };

export function SectionHeading(p: BlockProps<"SectionHeading">) {
  const middle = p.align === "center";
  return (
    <section className={`px-5 py-20 sm:px-8 lg:py-28 ${backgrounds[p.background]}`}>
      <div className={`mx-auto max-w-6xl ${middle ? "text-center" : ""}`}>
        {p.eyebrow && (
          <p className={`label mb-5 ${p.background === "navy" ? "text-accent-wash" : "text-accent"}`}>{p.eyebrow}</p>
        )}
        <MaskedHeading
          text={p.heading}
          tint={p.ending}
          className={`max-w-[18ch] text-[40px] sm:text-[56px] ${middle ? "mx-auto" : ""}`}
        />
        {p.text && (
          <p
            className={`mt-5 max-w-[56ch] text-lg leading-relaxed whitespace-pre-line ${middle ? "mx-auto" : ""} ${quiet[p.background]}`}
          >
            {p.text}
          </p>
        )}
      </div>
    </section>
  );
}

type Part = BlockProps<"RichTextBlock">["parts"][number];

/** Neighbouring list lines belong to one list. */
const grouped = (parts: Part[]) =>
  parts.reduce<Part[][]>((groups, part) => {
    const last = groups.at(-1);
    const isLine = part.style === "bullet" || part.style === "number";
    if (isLine && last?.[0].style === part.style) last.push(part);
    else groups.push([part]);
    return groups;
  }, []);

export function RichTextBlock(p: BlockProps<"RichTextBlock">) {
  return (
    <section className={`px-5 py-16 sm:px-8 lg:py-20 ${backgrounds[p.background]}`}>
      <div className={`mx-auto max-w-[68ch] space-y-5 text-[18px] leading-relaxed ${p.align === "center" ? "text-center" : ""}`}>
        {grouped(p.parts).map((parts, i) => {
          const { style, text } = parts[0];
          if (style === "heading") {
            return (
              <h2 key={i} className="display pt-4 text-[30px] first:pt-0 sm:text-[36px]">
                {text}
              </h2>
            );
          }
          if (style === "paragraph") {
            return (
              <p key={i} className={`whitespace-pre-line ${quiet[p.background]}`}>
                {text}
              </p>
            );
          }
          const List = style === "number" ? "ol" : "ul";
          return (
            <List
              key={i}
              className={`list-inside space-y-2 ${style === "number" ? "list-decimal" : "list-disc"} ${quiet[p.background]}`}
            >
              {parts.map((line, l) => (
                <li key={l}>{line.text}</li>
              ))}
            </List>
          );
        })}
      </div>
    </section>
  );
}

export function FeatureCardsGrid(p: BlockProps<"FeatureCardsGrid">) {
  return (
    <section className={`px-5 py-20 sm:px-8 lg:py-28 ${backgrounds[p.background]}`}>
      <div className="mx-auto max-w-6xl">
        {p.heading && (
          <MaskedHeading text={p.heading} className="mx-auto mb-12 max-w-[18ch] text-center text-[40px] sm:text-[52px]" />
        )}
        <ul className="flex flex-wrap justify-center gap-4 lg:gap-6">
          {p.cards.map((card, i) => (
            <li key={i} className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-1rem)]">
              <Reveal delay={(i % 3) * 0.08} className="h-full panel round-28 p-7 sm:p-8">
                <h3 className="font-serif text-[26px] leading-tight tracking-[-0.02em]">{card.title}</h3>
                <p className="mt-3 leading-relaxed whitespace-pre-line text-muted">{card.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ImageTextSplit(p: BlockProps<"ImageTextSplit">) {
  return (
    <section className={`px-5 py-20 sm:px-8 lg:py-28 ${backgrounds[p.background]}`}>
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <Reveal
          className={`relative aspect-[10/9] overflow-hidden round-32 ${p.side === "right" ? "lg:order-2" : ""}`}
        >
          <EditorialImage name={p.picture} sizes="(min-width: 1024px) 560px, 92vw" />
        </Reveal>
        <div>
          <MaskedHeading text={p.heading} className="max-w-[16ch] text-[40px] sm:text-[48px]" />
          <p className={`mt-5 max-w-[52ch] text-[17px] leading-relaxed whitespace-pre-line ${quiet[p.background]}`}>
            {p.text}
          </p>
          {p.buttonOn === "yes" && (
            <div className="mt-8">
              <ButtonLink href={p.link} variant={p.background === "navy" ? "primary" : "dark"}>
                {p.button}
              </ButtonLink>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

const banners = {
  blue: { look: "on-dark bg-accent text-cream", button: "white" },
  navy: { look: "on-dark bg-navy-deep text-cream", button: "primary" },
  cream: { look: "bg-cream text-ink", button: "dark" },
} as const;

export function CTABanner(p: BlockProps<"CTABanner">) {
  const { look, button } = banners[p.color];
  return (
    <section className="px-3 py-16 sm:px-6 lg:py-20">
      <Reveal className={`mx-auto max-w-7xl round-32 px-6 py-16 text-center lg:py-20 ${look}`}>
        <MaskedHeading text={p.heading} className="mx-auto max-w-[18ch] text-[38px] sm:text-[52px]" />
        <p className="mx-auto mt-5 max-w-[46ch] text-lg leading-relaxed whitespace-pre-line opacity-90">{p.text}</p>
        <div className="mt-9">
          <ButtonLink href={p.link} variant={button}>
            {p.button}
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}

const spaces = { small: "h-10 lg:h-14", medium: "h-20 lg:h-28", large: "h-32 lg:h-48" };

export function SpacerBlock(p: BlockProps<"SpacerBlock">) {
  return <div aria-hidden className={`${spaces[p.size]} ${backgrounds[p.background]}`} />;
}
