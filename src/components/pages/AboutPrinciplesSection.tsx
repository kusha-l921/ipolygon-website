import { Cpu, Target, UsersRound, Waypoints } from "lucide-react";
import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { Reveal } from "@/components/motion/Reveal";
import type { BlockProps } from "@/lib/studio/blocks";

const icons = [UsersRound, Waypoints, Target, Cpu];

/** How we work, as open rows between hairlines. */
export function AboutPrinciplesSection(p: BlockProps<"AboutPrinciplesSection">) {
  return (
    <section className="px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-[1296px] gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28 editing:static">
            <p className="label text-accent">{p.eyebrow}</p>
            <MaskedHeading text={p.heading} tint={p.ending} className="blue-tint mt-4 text-[38px] sm:text-[50px]" />
          </div>
        </div>
        <ul className="divide-y divide-edge border-y border-edge lg:col-span-8">
          {p.items.map((item, i) => {
            const Icon = icons[i % icons.length];
            return (
              <li key={i}>
                <Reveal className="grid items-start gap-x-6 gap-y-2 py-7 sm:grid-cols-[2.75rem_minmax(0,5fr)_minmax(0,6fr)] sm:py-9">
                  <Icon aria-hidden size={24} strokeWidth={1.7} className="mt-1 text-accent max-sm:mb-1" />
                  <h3 className="font-serif text-[26px] leading-tight tracking-[-0.02em]">{item.title}</h3>
                  <p className="text-[17px] leading-relaxed text-muted">{item.text}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
