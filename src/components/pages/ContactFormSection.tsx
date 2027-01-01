import type { ReactNode } from "react";
import { Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import { MaskedHeading } from "@/components/motion/MaskedHeading";
import type { BlockProps } from "@/lib/studio/blocks";
import { ContactForm } from "./ContactForm";

const Row = ({ icon: Icon, label, children }: { icon: LucideIcon; label: string; children: ReactNode }) => (
  <div className="flex gap-4 py-4 first:pt-0 last:pb-0">
    <span className="grid size-10 shrink-0 place-items-center round-12 bg-accent-wash text-accent">
      <Icon aria-hidden size={19} strokeWidth={1.8} />
    </span>
    <div className="min-w-0">
      <dt className="text-[14px] text-muted">{label}</dt>
      <dd className="mt-0.5 leading-snug font-medium [overflow-wrap:anywhere]">{children}</dd>
    </div>
  </div>
);

export function ContactFormSection({ eyebrow, heading, ending, sub, details, next, form, done }: BlockProps<"ContactFormSection">) {
  return (
    <section className="px-5 pt-32 pb-20 sm:px-8 lg:pt-40 lg:pb-28">
      <div className="mx-auto grid max-w-[1296px] items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="label rise text-accent">{eyebrow}</p>
          <MaskedHeading as="h1" text={heading} tint={ending} className="blue-tint mt-5 max-w-[12ch] text-[44px] sm:text-[60px] lg:text-[64px]" />
          <p className="rise mt-5 max-w-[44ch] text-lg leading-relaxed text-muted [animation-delay:200ms]">{sub}</p>

          <address className="mt-9 round-24 border border-edge bg-card p-6 not-italic sm:p-7">
            <p className="font-semibold">{details.name}</p>
            <dl className="mt-5 divide-y divide-edge">
              <Row icon={Mail} label={details.emailLabel}>
                <a href={`mailto:${details.email}`} className="transition-colors hover:text-accent">
                  {details.email}
                </a>
              </Row>
              <Row icon={Phone} label={details.phoneLabel}>
                <a href={`tel:${details.phone.replace(/[^\d+]/g, "")}`} className="transition-colors hover:text-accent">
                  {details.phone}
                </a>
              </Row>
              <Row icon={MapPin} label={details.officeLabel}>
                {details.office}
              </Row>
            </dl>
          </address>

          <h2 className="mt-9 text-[15px] font-semibold">{next.title}</h2>
          <ol className="mt-4 grid grid-cols-3">
            {[next.step1, next.step2, next.step3].map((step, i) => (
              <li key={i} className="relative pr-3">
                {i < 2 && <span aria-hidden className="absolute top-[15px] right-0 left-8 h-0.5 bg-accent/30" />}
                <span className="relative grid size-8 place-items-center rounded-full bg-accent font-mono text-[12px] text-white">0{i + 1}</span>
                <span className="mt-2.5 block max-w-[12ch] text-[15px] leading-snug font-medium">{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="round-24 border border-edge bg-card p-6 shadow-[0_24px_48px_-14px_rgba(15,23,42,0.10)] sm:p-10 lg:col-span-7">
          <ContactForm to={details.email} form={form} done={done} />
        </div>
      </div>
    </section>
  );
}
