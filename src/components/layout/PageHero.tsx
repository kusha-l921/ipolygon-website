import type { ReactNode } from "react";
import { HeroShell } from "@/components/motion/HeroShell";
import type { PictureName } from "@/lib/media";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { MaskedHeading } from "@/components/motion/MaskedHeading";

/** Opening band shared by every inner page; the navbar floats above it. */
export function PageHero({
  label,
  title,
  text,
  picture,
  tone = "dark",
  children,
}: {
  label: string;
  title: string;
  text?: string;
  picture: PictureName;
  /** "light" is for bright pictures: dark text on a pale veil. */
  tone?: "dark" | "light";
  children?: ReactNode;
}) {
  const light = tone === "light";
  return (
    <HeroShell
      backdrop={
        <>
          <EditorialImage name={picture} sizes="100vw" preload className={light ? "" : "object-top"} />
          <div
            className={`absolute inset-0 bg-radial ${light ? "from-cream/85 to-cream/25 to-75%" : "from-navy-deep/85 to-navy-deep/35 to-75%"}`}
          />
        </>
      }
      light={light}
      className="px-5 pt-36 pb-16 text-center sm:px-8 lg:pt-48 lg:pb-28"
    >
      <div className="mx-auto max-w-[1296px]">
        <p className={`label rise ${light ? "text-accent" : "text-accent-wash"}`}>{label}</p>
        <MaskedHeading
          as="h1"
          text={title}
          className="mx-auto mt-5 max-w-[19ch] text-[42px] sm:text-[60px] lg:text-[72px]"
        />
        {text && (
          <p
            className={`rise mx-auto mt-6 max-w-[58ch] text-lg leading-relaxed ${light ? "text-ink/85" : "text-cream/85"} [animation-delay:200ms]`}
          >
            {text}
          </p>
        )}
        {children}
      </div>
    </HeroShell>
  );
}
