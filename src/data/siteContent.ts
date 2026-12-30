/** Single source of truth for all copy. Facts come from ipolygon.co. */

/** Scenes in components/visuals/Showcase.tsx. */
export type VisualName =
  | "workflow"
  | "journey"
  | "found"
  | "tests"
  | "review"
  | "social"
  | "plan"
  | "chat"
  | "brand"
  | "identity"
  | "kit"
  | "customers"
  | "report"
  | "logo"
  | "servicesMarketing"
  | "servicesSocial"
  | "servicesBrand"
  | "storySocial"
  | "storyBrand";

export const company = {
  brand: "iPolygon",
  legal: "Polygon Pixels LLP",
  email: "info@polygonpixels.com",
  phone: "+91 81698 52929",
  phoneHref: "tel:+918169852929",
  address: ["Enam Sambhav, WeWork BKC", "C-20, G Block, Bandra Kurla Complex", "Mumbai 400051"],
  summary: "We help your business look good, get found and win more customers.",
} as const;

export const hero = {
  titleTop: "Smart digital marketing",
  titleBottom: "built to bring you",
  titleAccent: "buyers.",
  sub: "We make your business look great online, reach the right people, and fill your calendar with real leads.",
} as const;

export const about = {
  eyebrow: "ABOUT US",
  heading: "We turn online attention into real business.",
  body: "Most businesses waste money on marketing that gets likes instead of real customers. At iPolygon, we keep things simple. We use smart digital marketing—from making your brand stand out online to reaching the exact people ready to buy—so you get steady leads, real sales calls, and measurable growth. No confusing buzzwords, just results you can see.",
  mission:
    "To help our clients grow. We do our best work, make good marketing easy to get, use the latest tools, and build every plan around what your business wants.",
  vision: "To be the partner any business can count on when it is ready to grow.",
  values: [
    {
      title: "Numbers Over Guesswork",
      text: "We check what brings real customers and focus your budget only on what works.",
    },
    {
      title: "Everything Under One Roof",
      text: "Your marketing, social media, and brand design handled together by one team.",
    },
    {
      title: "Simple, Honest English",
      text: "Clear updates anyone can understand—never hiding behind confusing buzzwords.",
    },
  ],
} as const;

/** Every number here appears on the ipolygon.co homepage. */
export const stats = [
  { value: 10, suffix: "M+", label: "Real Eyes Reached", note: "Visits we have brought to our clients online" },
  { value: 100, suffix: "+", label: "Businesses Helped", note: "Clients who have trusted us to help them grow" },
  { value: 1, suffix: "M+", label: "Revenue Generated", note: "Money our work has helped clients earn" },
] as const;

export const impact = {
  heading: "10M+ real eyes reached\nfor 100+ growing businesses.",
} as const;

export const reach = {
  heading: "Helping businesses grow from Mumbai and beyond.",
  sub: "100+ companies trusted iPolygon to get noticed and win real customers.",
} as const;

export type StoryItem = { title: string; text: string; visual: VisualName; caption?: string };

export const approach: { eyebrow: string; heading: string; items: StoryItem[] } = {
  eyebrow: "OUR APPROACH",
  heading: "Marketing shouldn't feel complicated.",
  items: [
    {
      caption: "Look Great",
      title: "A Look That Builds Instant Trust",
      text: "We make your logo, colours and pictures look good together, so people are happy to choose you.",
      visual: "identity",
    },
    {
      caption: "Get Found",
      title: "A Plan Built Around Real Buyers",
      text: "We go after the people who need what you sell, not empty likes that don't bring real buyers.",
      visual: "journey",
    },
    {
      caption: "Keep Growing",
      title: "Do More of What Works",
      text: "We look at the numbers with you, keep what brings customers, and stop what doesn't.",
      visual: "review",
    },
  ],
};

export const closing = {
  heading: "Ready to grow your business?",
  sub: "Reach out to our team in Mumbai and let's talk about what your business needs next.",
} as const;

export type ServiceId = "marketing" | "social-media" | "designing";

export type Service = {
  id: ServiceId;
  href: string;
  name: string;
  headline: string;
  /** Two short lines beside the card on the homepage. */
  short: string;
  copy: string;
  /** Scene on the homepage card. */
  visual: VisualName;
  /** The same scene on the services page, with its own film. */
  pageVisual: VisualName;
  itemsHeading: string;
  items: StoryItem[];
};

export const servicesIntro = {
  heading: "Three clear ways we help your business grow.",
  sub: "Your marketing, your social media and your design, all handled by one team.",
} as const;

export const services: Service[] = [
  {
    id: "marketing",
    href: "/services/marketing",
    name: "Smart Marketing",
    headline: "Bring the right buyers straight to your business.",
    short: "We help people find you on Google and give them a good reason to get in touch.",
    copy: "We help people find you when they search on Google, and we reach the exact people who need what you sell. We follow real numbers, not guesswork.",
    visual: "workflow",
    pageVisual: "servicesMarketing",
    itemsHeading: "What we do to bring you customers.",
    items: [
      {
        title: "Finding new customers",
        text: "We look for people who could really buy from you, and give them a good reason to call or write to you.",
        visual: "customers",
      },
      {
        title: "Showing up on Google",
        text: "When someone searches for what you sell, you want to be there. We help your business show up so more people find you.",
        visual: "found",
      },
      {
        title: "Small tests, faster growth",
        text: "We try a new idea in a small way first. If people like it, we do more of it. If they don't, we stop.",
        visual: "tests",
      },
      {
        title: "Simple reports",
        text: "We turn your numbers into easy charts, so you can see what is going well and decide what to do next.",
        visual: "report",
      },
    ],
  },
  {
    id: "social-media",
    href: "/services/marketing#social-media",
    name: "Social Media",
    headline: "Social media that brings you real customers.",
    short: "We plan, design and post for you, so your page stays active and people get in touch.",
    copy: "We look after your social media from start to finish. You get a page that stays active, looks good and brings in real enquiries.",
    visual: "social",
    pageVisual: "servicesSocial",
    itemsHeading: "How we look after your social media.",
    items: [
      {
        title: "Planning what to post",
        text: "We make a clear plan for the weeks ahead, so you always know what is going up and when.",
        visual: "plan",
      },
      {
        title: "Making and sharing posts",
        text: "We write and design each post, then share it for you. You can get on with running your business.",
        visual: "storySocial",
      },
      {
        title: "Staying close to your customers",
        text: "We look after your page and how people see you online, so followers feel heard and come back.",
        visual: "chat",
      },
    ],
  },
  {
    id: "designing",
    href: "/services/designing",
    name: "Brand & Design",
    headline: "Make your business look sharp, clear, and trustworthy.",
    short: "We design the logo, colours and pictures that help people remember and trust you.",
    copy: "People decide whether they trust a business in seconds. We design logos, colours and pictures that make them want to choose yours.",
    visual: "brand",
    pageVisual: "servicesBrand",
    itemsHeading: "What we design for you.",
    items: [
      {
        title: "Your logo",
        text: "We design a logo that is simple, looks right for your business and is easy to remember.",
        visual: "logo",
      },
      {
        title: "Your colours and style",
        text: "We choose the colours, letters and style that go with it, so people know it is you wherever they see you.",
        visual: "storyBrand",
      },
      {
        title: "Pictures and posts",
        text: "We design the pictures you share, so everything looks like it comes from the same business.",
        visual: "kit",
      },
    ],
  },
];
