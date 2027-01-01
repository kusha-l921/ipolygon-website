import { company } from "@/data/siteContent";
import { groupHref, gtmGroups, gtmServices, serviceHref } from "@/lib/gtm-services";

/** The four GTM groups with their services, as the header and the menu list them. */
export const serviceGroups = gtmGroups.map((g) => ({
  href: groupHref(g),
  name: g.name,
  line: g.line,
  links: g.services.map((s) => ({ href: serviceHref(s), name: s.name, covers: s.covers })),
}));

export type MenuKey = "home" | "about" | "services" | "contact";

export const menuLinks: { key: MenuKey; href: string; name: string; lines: [string, string] }[] = [
  {
    key: "home",
    href: "/",
    name: "Home",
    lines: ["Your entire go-to-market,", "built to compound."],
  },
  {
    key: "about",
    href: "/about",
    name: "About Us",
    lines: ["Who we are, how we work,", "and what we care about."],
  },
  {
    key: "services",
    href: "/services",
    name: "Services",
    lines: ["Four pillars, ten GTM services,", "one connected engine."],
  },
  {
    key: "contact",
    href: "/contact",
    name: "Contact Us",
    lines: ["Tell us what you're building.", "Our senior team will reply."],
  },
];

export const office = [company.address[0].split(", ").pop(), "Mumbai"].join(", ");

export function menuKeyFor(pathname: string): MenuKey {
  if (pathname.startsWith("/services")) return "services";
  return menuLinks.find((l) => l.href === pathname)?.key ?? "home";
}

/** Short page name for the corner control. */
export function pageName(pathname: string) {
  const service = gtmServices.find((s) => serviceHref(s) === pathname);
  return (service ?? menuLinks.find((l) => l.href === pathname))?.name ?? "iPolygon";
}
