import Link from "next/link";
import { company, services } from "@/data/siteContent";
import { FooterWordmark } from "@/components/layout/FooterWordmark";
import { Logo } from "@/components/ui/Logo";

const columns = [
  {
    title: "Services",
    links: [{ href: "/services", name: "All Services" }, ...services.map((s) => ({ href: s.href, name: s.name }))],
  },
  {
    title: "Company",
    links: [
      { href: "/", name: "Home" },
      { href: "/about", name: "About Us" },
      { href: "/contact", name: "Contact Us" },
    ],
  },
];

export function Footer() {
  const linkClass = "transition-colors hover:text-accent";
  return (
    <footer className="overflow-x-clip border-t border-line bg-linear-to-b from-paper from-35% to-cream">
      <div className="mx-auto grid max-w-[1360px] gap-x-8 gap-y-12 px-5 pt-16 sm:grid-cols-2 sm:px-8 lg:grid-cols-12 lg:pt-20">
        <div className="lg:col-span-4">
          <Logo tone="black" className="h-10" />
          <p className="mt-5 font-semibold">
            {company.legal} ({company.brand})
          </p>
          <p className="mt-2 max-w-[34ch] leading-relaxed text-muted">{company.summary}</p>
        </div>
        {columns.map((c) => (
          <nav
            key={c.title}
            aria-label={c.title}
            className={c.title === "Services" ? "lg:col-span-3" : "lg:col-span-2"}
          >
            <h2 className="text-[15px] text-muted">{c.title}</h2>
            <ul className="mt-4 space-y-3">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div className="lg:col-span-3">
          <h2 className="text-[15px] text-muted">Contact</h2>
          <address className="mt-4 space-y-3 not-italic">
            <p className="leading-relaxed">{company.address.join(", ")}</p>
            <p>
              <a href={`mailto:${company.email}`} className={linkClass}>
                {company.email}
              </a>
            </p>
            <p>
              <a href={company.phoneHref} className={linkClass}>
                {company.phone}
              </a>
            </p>
          </address>
        </div>
      </div>
      <p className="mx-auto mt-16 max-w-[1360px] px-5 text-sm text-muted sm:px-8">
        © 2026 {company.legal} ({company.brand}). All rights reserved.
      </p>
      <FooterWordmark />
    </footer>
  );
}
