import { company, services } from "@/data/siteContent";
import type { PictureName } from "@/lib/media";

const notes: Record<string, string> = {
  "/services/marketing": "Get found by people ready to buy",
  "/services/marketing#social-media": "Posts planned, made and shared for you",
  "/services/designing": "Logos, colours and pictures people trust",
};

export const serviceLinks = services.map((s) => ({ href: s.href, name: s.name, note: notes[s.href] }));

export const allServices = { href: "/services", name: "All Services", note: "Everything we do, in one place" };

export type MenuKey = "home" | "about" | "services" | "contact";

export const menuLinks: { key: MenuKey; href: string; name: string; picture: PictureName; lines: [string, string] }[] = [
  {
    key: "home",
    href: "/",
    name: "Home",
    picture: "buyers",
    lines: ["Smart digital marketing,", "built to bring you buyers."],
  },
  {
    key: "about",
    href: "/about",
    name: "About Us",
    picture: "loft",
    lines: ["Who we are, how we work,", "and what we care about."],
  },
  {
    key: "services",
    href: "/services",
    name: "Services",
    picture: "improve",
    lines: ["Marketing, social media and design,", "all handled by one team."],
  },
  {
    key: "contact",
    href: "/contact",
    name: "Contact Us",
    picture: "clients",
    lines: ["Tell us what your business needs.", "We would love to hear from you."],
  },
];

export const office = [company.address[0].split(", ").pop(), "Mumbai"].join(", ");

export function menuKeyFor(pathname: string): MenuKey {
  if (pathname.startsWith("/services")) return "services";
  return menuLinks.find((l) => l.href === pathname)?.key ?? "home";
}

/** Short page name for the corner control. */
export function pageName(pathname: string) {
  const known = [allServices, ...serviceLinks, ...menuLinks].find((l) => l.href === pathname);
  if (pathname === "/services") return "Services";
  return known?.name ?? "iPolygon";
}
