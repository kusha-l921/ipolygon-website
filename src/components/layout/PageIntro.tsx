import type { ReactNode } from "react";
import { MaskedHeading } from "@/components/motion/MaskedHeading";

/** Opening of every inner page: words on the plain canvas, with a drawing beside them when there is one. */
export function PageIntro({
  label,
  title,
  accent,
  text,
  art,
  children,
}: {
  label: ReactNode;
  title: string;
  /** Words of the title shown in blue. */
  accent?: string;
  text?: string;
  art?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section data-page-top="light" className="px-5 pt-32 pb-16 sm:px-8 lg:pt-40 lg:pb-24">
      <div className="mx-auto grid max-w-[1296px] items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className={art ? "lg:col-span-7" : "lg:col-span-10"}>
          <div className="rise text-accent">{label}</div>
          <MaskedHeading
            as="h1"
            text={title}
            tint={accent}
            className={`blue-tint mt-5 text-[42px] sm:text-[60px] ${art ? "max-w-[15ch] lg:text-[66px]" : "max-w-[20ch] lg:text-[76px]"}`}
          />
          {text && <p className="rise mt-6 max-w-[52ch] text-lg leading-relaxed text-pretty text-muted [animation-delay:200ms]">{text}</p>}
          {children && <div className="rise mt-9 flex flex-wrap gap-3 [animation-delay:280ms]">{children}</div>}
        </div>
        {art && <div className="mx-auto w-full max-w-[520px] px-2.5 lg:col-span-5 lg:px-0">{art}</div>}
      </div>
    </section>
  );
}
