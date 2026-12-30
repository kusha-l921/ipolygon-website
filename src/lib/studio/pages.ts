/** Every page the studio can edit. Anything outside this list is refused by the API. */
export const pages = {
  home: { path: "/", name: "Home" },
  about: { path: "/about", name: "About" },
  services: { path: "/services", name: "Services" },
  "services-marketing": { path: "/services/marketing", name: "Smart Marketing" },
  "services-designing": { path: "/services/designing", name: "Brand & Design" },
  contact: { path: "/contact", name: "Contact" },
} as const;

export type PageKey = keyof typeof pages;
export const pageKeys = Object.keys(pages) as PageKey[];
export const isPageKey = (key: unknown): key is PageKey => typeof key === "string" && Object.hasOwn(pages, key);
