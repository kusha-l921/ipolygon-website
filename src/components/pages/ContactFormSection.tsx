import type { ReactNode } from "react";
import type { BlockProps } from "@/lib/studio/blocks";
import { ContactForm } from "./ContactForm";

const big =
  "font-serif text-[25px] leading-snug tracking-[-0.02em] [overflow-wrap:anywhere] sm:text-[30px] transition-colors";

const Row = ({ label, last, children }: { label: string; last?: boolean; children: ReactNode }) => (
  <div className={`${last ? "border-y" : "border-t"} border-line py-7`}>
    <dt className="text-muted">{label}</dt>
    <dd className={`mt-2 ${last ? big : ""}`}>{children}</dd>
  </div>
);

export function ContactFormSection({ details, form, done }: BlockProps<"ContactFormSection">) {
  return (
    <section className="px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto grid max-w-[1296px] gap-14 lg:grid-cols-12">
        <address className="not-italic lg:col-span-5">
          <p className="font-semibold">{details.name}</p>
          <dl className="mt-8">
            <Row label={details.emailLabel}>
              <a href={`mailto:${details.email}`} className={`${big} hover:text-accent`}>
                {details.email}
              </a>
            </Row>
            <Row label={details.phoneLabel}>
              <a href={`tel:${details.phone.replace(/[^\d+]/g, "")}`} className={`${big} hover:text-accent`}>
                {details.phone}
              </a>
            </Row>
            <Row label={details.officeLabel} last>
              {details.office}
            </Row>
          </dl>
        </address>
        <div className="round-28 bg-cream p-6 sm:p-10 lg:col-span-6 lg:col-start-7">
          <ContactForm to={details.email} form={form} done={done} />
        </div>
      </div>
    </section>
  );
}
