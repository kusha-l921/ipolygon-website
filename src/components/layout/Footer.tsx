import Link from "next/link";
import { company } from "@/data/siteContent";
import { groupHref, gtmGroups, serviceHref } from "@/lib/gtm-services";
import { Logo } from "@/components/ui/Logo";

const pages = [
  { href: "/", name: "Home" },
  { href: "/about", name: "About" },
  { href: "/services", name: "Services" },
  { href: "/contact", name: "Contact" },
];

const quiet = "text-muted transition-colors hover:text-accent";

export function Footer() {
  return (
    <footer className="overflow-x-clip border-t border-edge bg-band">
      <div className="mx-auto max-w-[1296px] px-5 sm:px-8 xl:px-0">
        <div className="grid gap-10 py-14 lg:grid-cols-12 lg:gap-8 lg:py-16">
          <div className="lg:col-span-5">
            <Logo tone="black" className="h-10" />
            <p className="mt-5 max-w-[38ch] text-[17px] leading-relaxed text-muted">{company.summary}</p>
          </div>
          <address className="grid gap-8 not-italic sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            <div>
              <h2 className="text-[15px] font-semibold">Talk to us</h2>
              <p className="mt-3">
                <a href={`mailto:${company.email}`} className={quiet}>
                  {company.email}
                </a>
              </p>
              <p className="mt-2">
                <a href={company.phoneHref} className={quiet}>
                  {company.phone}
                </a>
              </p>
            </div>
            <div>
              <h2 className="text-[15px] font-semibold">Visit us</h2>
              <p className="mt-3 leading-relaxed text-muted">
                {company.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </div>
          </address>
        </div>

        <nav aria-label="GTM services" className="grid gap-x-8 gap-y-10 border-t border-edge py-12 sm:grid-cols-2 lg:grid-cols-4">
          {gtmGroups.map((g, i) => (
            <div key={g.key}>
              <h2 className="text-[15px] font-semibold">
                <Link href={groupHref(g)} className="transition-colors hover:text-accent">
                  <span className="mr-2 font-mono text-[13px] font-normal text-accent">0{i + 1}</span>
                  {g.name}
                </Link>
              </h2>
              <ul className="mt-4 space-y-2.5 text-[15px]">
                {g.services.map((s) => (
                  <li key={s.slug}>
                    <Link href={serviceHref(s)} className={quiet}>
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="flex flex-col gap-5 border-t border-edge py-7 text-[15px] sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            © 2026 {company.legal} ({company.brand}). All rights reserved.
          </p>
          <nav aria-label="Pages">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 font-medium">
              {pages.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-accent">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
