import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { Reveal } from "@/components/motion/Reveal";
import { CountUp } from "@/components/ui/CountUp";
import type { BlockProps } from "@/lib/studio/blocks";

/** "10M+" counts up to 10. Anything that does not start with a whole number simply stands there. */
function Big({ children }: { children: string }) {
  const [, digits, suffix] = /^(\d{1,6})(\D*)$/.exec(children) ?? [];
  return digits ? <CountUp value={Number(digits)} suffix={suffix} /> : children;
}

export function AboutStatsSection({ heading, numbers }: BlockProps<"AboutStatsSection">) {
  return (
    <section className="bg-navy-deep px-5 py-24 text-cream sm:px-8 lg:py-32">
      <div className="mx-auto max-w-[1296px]">
        <MaskedHeading text={heading} className="text-[40px] sm:text-[52px]" />
        <dl className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-3">
          {numbers.map((n, i) => (
            <Reveal key={i} delay={(i % 3) * 0.08} className="flex flex-col border-t border-line-dark pt-6">
              <dt className="order-2 mt-3 font-semibold">
                {n.label}
                {n.note && <span className="mt-1 block font-normal text-slate-light">{n.note}</span>}
              </dt>
              <dd className="display text-[72px] leading-none lg:text-[112px]">
                <Big>{n.big}</Big>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
