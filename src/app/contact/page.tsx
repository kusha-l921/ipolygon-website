import type { Metadata } from "next";
import { closing, company } from "@/data/siteContent";
import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = { title: "Contact Us", description: closing.sub };

export default function ContactPage() {
  const big =
    "font-serif text-[25px] leading-snug tracking-[-0.02em] [overflow-wrap:anywhere] sm:text-[30px] transition-colors";
  return (
    <>
      <PageHero picture="contactHero" label="CONTACT US" title="We would love to hear from you." text={closing.sub} />
      <section className="px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto grid max-w-[1296px] gap-14 lg:grid-cols-12">
          <address className="not-italic lg:col-span-5">
            <p className="font-semibold">
              {company.brand} ({company.legal})
            </p>
            <dl className="mt-8">
              <div className="border-t border-line py-7">
                <dt className="text-muted">Email</dt>
                <dd className="mt-2">
                  <a href={`mailto:${company.email}`} className={`${big} hover:text-accent`}>
                    {company.email}
                  </a>
                </dd>
              </div>
              <div className="border-t border-line py-7">
                <dt className="text-muted">Phone</dt>
                <dd className="mt-2">
                  <a href={company.phoneHref} className={`${big} hover:text-accent`}>
                    {company.phone}
                  </a>
                </dd>
              </div>
              <div className="border-y border-line py-7">
                <dt className="text-muted">Office</dt>
                <dd className={`mt-2 ${big}`}>{company.address.join(", ")}</dd>
              </div>
            </dl>
          </address>
          <div className="rounded-[28px] bg-cream p-6 sm:p-10 lg:col-span-6 lg:col-start-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
