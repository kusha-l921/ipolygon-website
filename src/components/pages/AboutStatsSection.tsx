import { Reveal } from "@/components/motion/Reveal";
import { CountUp } from "@/components/ui/CountUp";
import type { BlockProps } from "@/lib/studio/blocks";

/** "10M+" counts up to 10. A year, or anything that does not start with a whole number, simply stands there. */
function Big({ children }: { children: string }) {
  const [, digits, suffix] = /^(\d{1,6})(\D*)$/.exec(children) ?? [];
  const isYear = digits?.length === 4 && !suffix;
  return digits && !isYear ? <CountUp value={Number(digits)} suffix={suffix} /> : children;
}

export function AboutStatsSection({ heading, numbers }: BlockProps<"AboutStatsSection">) {
  return (
    <section className="border-y border-edge bg-band px-5 py-16 sm:px-8 lg:py-20">
      <div className="mx-auto max-w-[1296px]">
        <h2 className="label text-accent">{heading}</h2>
        <dl className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {numbers.map((n, i) => (
            <Reveal key={i} delay={(i % 4) * 0.07}>
              <div className="slab flex h-full flex-col round-20 p-5 transition-transform duration-300 ease-out-soft hover:-translate-y-1.5 sm:p-7">
                <dt className="order-2 mt-3 text-[15px] leading-snug font-semibold sm:text-[16px]">
                  {n.label}
                  {n.note && <span className="mt-1.5 block text-[14px] font-normal text-muted">{n.note}</span>}
                </dt>
                <dd className="display text-[46px] leading-none sm:text-[64px]">
                  <Big>{n.big}</Big>
                </dd>
                <span aria-hidden className="order-3 mt-auto block pt-5">
                  <span className="block h-1 w-9 rounded-full bg-accent" />
                </span>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
