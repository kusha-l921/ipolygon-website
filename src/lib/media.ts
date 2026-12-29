/** Original films in public/media. Each poster shows the first moment of its film. */
export const films = {
  hero: { src: "/media/hero-ambient.mp4", poster: "/media/hero-poster.webp" },
  marketing: { src: "/media/card-marketing.mp4", poster: "/media/card-marketing.webp" },
  social: { src: "/media/card-social.mp4", poster: "/media/card-social.webp" },
  design: { src: "/media/card-design.mp4", poster: "/media/card-design.webp" },
  cta: { src: "/media/cta-ambient.mp4", poster: "/media/cta-poster.webp" },
} as const;

/** Original pictures in public/media. */
export const pictures = {
  hero: "/media/hero-poster.webp",
  ripples: "/media/card-social.webp",
  columns: "/media/cta-poster.webp",
  reach: "/media/orbit-reach.webp",
  clients: "/media/orbit-clients.webp",
  growth: "/media/orbit-growth.webp",
  team: "/media/orbit-team.webp",
  studio: "/media/about-editorial.webp",
  trust: "/media/approach-01-trust.webp",
  buyers: "/media/approach-02-buyers.webp",
  improve: "/media/approach-03-growth.webp",
  marketingBanner: "/media/services-marketing-banner.webp",
  designBanner: "/media/services-designing-banner.webp",
} as const;

export type FilmName = keyof typeof films;
export type PictureName = keyof typeof pictures;
