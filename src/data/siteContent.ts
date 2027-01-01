/** The built-in copy. The studio starts from it and returns to it. Facts come from ipolygon.co. */

export const company = {
  brand: "iPolygon",
  legal: "Polygon Pixels LLP",
  email: "info@polygonpixels.com",
  phone: "+91 81698 52929",
  phoneHref: "tel:+918169852929",
  address: ["Enam Sambhav, WeWork BKC", "Bandra Kurla Complex", "Mumbai 400051"],
  summary: "One senior team for visibility, growth, studio and AI. Since 2017.",
} as const;

export const hero = {
  lineOne: "Your entire",
  accent: "Go-To-Market,",
  lineThree: "built to compound.",
  tagline:
    "We connect visibility, outbound, brand design, and AI systems into one unified engine—so the right buyers find you, trust you, and buy.",
} as const;

/** The About page. */
export const about = {
  eyebrow: "ABOUT IPOLYGON",
  heading: "Built to make Go-To-Market work as one.",
  body: "We started in Mumbai in 2017. Over 9+ years we have helped 100+ businesses replace scattered vendors with one connected growth engine.",
  principles: {
    eyebrow: "HOW WE OPERATE",
    heading: "Simple rules, kept every day.",
    items: [
      { title: "One Senior Team", text: "The people who plan your growth are the people who run it." },
      { title: "Connected Channels", text: "Search, ads, design and AI share one plan and one set of data." },
      { title: "Built Around Buyers", text: "Every page, ad and message starts with what your buyer needs to know." },
      { title: "AI Where It Matters", text: "AI takes the repeat work. People make the decisions." },
    ],
  },
  place: { eyebrow: "WHERE WE WORK", heading: "Find us in the heart of BKC." },
} as const;

/** The About section on the homepage. */
export const aboutHome = {
  eyebrow: "ABOUT IPOLYGON",
  heading: "One GTM partner.\nZero silos.",
  summary:
    "Founded in 2017 in Mumbai, iPolygon replaces fragmented marketing agencies with one senior team running visibility, growth, design, and AI together.",
  before: {
    label: "BEFORE IPOLYGON",
    text: "Separate vendors for SEO, ads, design, and tech mean slow handoffs and scattered data.",
  },
  after: {
    label: "WITH IPOLYGON",
    text: "All 4 GTM pillars run on one shared strategy—so every channel compounds the next.",
  },
  proof: ["Est. 2017", "100+ Clients", "4 GTM Pillars"],
  /** What each card says before and after the four come together. */
  cards: [
    { oldName: "SEO Agency", oldText: "Siloed traffic", name: "GTM Visibility", text: "SEO · AEO · Social" },
    { oldName: "Ad Buyers", oldText: "No landing-page sync", name: "GTM Growth", text: "Ads · Media · Outreach" },
    { oldName: "Design Studio", oldText: "Pretty, not built to convert", name: "GTM Studio", text: "Brand · UI/UX · Web" },
    { oldName: "Tech Vendors", oldText: "Disconnected tools", name: "GTM Intelligence", text: "AI Agents · Software" },
  ],
  badge: "One Strategy · Shared Data · Compounding Growth",
} as const;

export const statsHeading = "PROVEN IN NUMBERS";

/** Every number here appears on the ipolygon.co homepage. */
export const stats = [
  { big: "2017", label: "Founded", note: "In Mumbai, 9+ years ago" },
  { big: "100+", label: "Businesses Helped", note: "Across our four GTM pillars" },
  { big: "1M+", label: "Revenue Generated", note: "Earned by our clients" },
  { big: "10M+", label: "Real Eyes Reached", note: "Visits brought to our clients" },
] as const;

export const impact = {
  eyebrow: "PROVEN IMPACT",
  heading: "Real results for\n100+ growing brands.",
  sub: "9+ years building Go-To-Market engines that actually convert.",
} as const;

export const approach = {
  eyebrow: "OUR APPROACH",
  heading: "Go-To-Market shouldn't feel complicated.",
  items: [
    {
      caption: "Audit & Map",
      title: "One clear GTM plan.",
      text: "We map your buyers, audit your channels, and pinpoint the fastest path to real enquiries.",
      chip: "Week 1 · GTM Blueprint",
    },
    {
      caption: "Build & Launch",
      title: "Everything goes live together.",
      text: "Your brand, website, search, ads, and outreach launch in sync—no waiting on separate vendors.",
      chip: "4 Pillars · Live in Sync",
    },
    {
      caption: "Automate & Compound",
      title: "Smarter every single week.",
      text: "AI workflows cut manual busywork while live attribution doubles down on what actually converts.",
      chip: "AI Agents · Compounding ROI",
    },
  ],
} as const;

export const closing = {
  eyebrow: "START YOUR GTM ENGINE",
  heading: "Ready to build a Go-To-Market that compounds?",
  sub: "One senior team across visibility, growth, studio, and AI. Zero vendor handoffs.",
} as const;

/** The same invitation at the end of the services page. */
export const unsure = {
  eyebrow: "NOT SURE WHERE TO START?",
  heading: "Let's find your first move.",
  sub: "Tell us where growth is stuck. We'll point you to the right service.",
} as const;

export const contact = {
  eyebrow: "CONTACT IPOLYGON",
  heading: "Let's map your Go-To-Market.",
  sub: "Tell us what you're building. You'll hear back directly from our senior team.",
  steps: ["Quick Review", "20-Min GTM Audit", "Clear Action Plan"],
} as const;

export const servicesIntro = {
  /** Above the cards on the homepage. */
  heading: "One Go-To-Market engine, four connected parts.",
  title: "Four pillars. Ten GTM services. One engine.",
  sub: "Pick the part you need today. Each one makes the others work harder.",
} as const;
