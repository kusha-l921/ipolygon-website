/**
 * The one list of what iPolygon offers. The header, menu, homepage, services page, service pages and footer
 * all read from here, so a change made here shows up everywhere.
 */

export type GtmGroupKey = "visibility" | "growth" | "studio" | "intelligence";

export type GtmService = {
  slug: string;
  name: string;
  /** What it covers, in one short line. */
  covers: string;
  /** Exact title for search results. */
  seoTitle: string;
  /** Short text for search results. */
  description: string;
  headline: string;
  /** Words of the headline shown in blue. */
  accent: string;
  /** What the client gets, in one line. */
  promise: string;
  included: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  /** How AI helps with this service. */
  edge: string;
};

export type GtmGroup = {
  key: GtmGroupKey;
  /** Also the place on the services page: /services#gtm-visibility. */
  slug: string;
  name: string;
  /** Name without "GTM", for tight places. */
  short: string;
  line: string;
  /** What it does, in plain words. */
  plain: string;
  poweredBy: string;
  edge: string;
  /** Its part in the journey from stranger to customer. */
  step: string;
  services: GtmService[];
};

export const gtmGroups: GtmGroup[] = [
  {
    key: "visibility",
    slug: "gtm-visibility",
    name: "GTM Visibility",
    short: "Visibility",
    line: "Get found where modern buyers search and scroll.",
    plain: "Show up in Google, AI answers, and social feeds before buyers even ask.",
    poweredBy: "AI search visibility",
    edge: "AI Search Visibility & GEO",
    step: "Get Found",
    services: [
      {
        slug: "gtm-seo",
        name: "GTM SEO",
        covers: "Technical SEO, content, links",
        seoTitle: "SEO Agency | iPolygon",
        description:
          "Technical SEO, content and links that put your business in front of people already searching for what you sell.",
        headline: "Be there when buyers search.",
        accent: "buyers search.",
        promise: "We fix your site, publish the pages buyers look for, and earn links that build trust.",
        included: [
          {
            title: "Technical SEO",
            text: "Speed, structure and indexing, sorted. Search engines can read every page that matters.",
          },
          { title: "Content", text: "Pages and articles built around what your buyers type, from first question to final choice." },
          { title: "Links", text: "Mentions and links from sites your market already reads and trusts." },
          { title: "Reporting", text: "Rankings, visits and enquiries in one view, so you see what search really brings in." },
        ],
        steps: [
          { title: "Find the gaps", text: "We audit your site and map the searches your competitors win today." },
          { title: "Fix and publish", text: "Technical fixes go first. Then new pages, starting with the ones closest to a sale." },
          { title: "Build on what ranks", text: "Pages that climb get more links and depth. Pages that stall get reworked." },
        ],
        edge: "AI sorts large sets of searches by intent, so the pages most likely to bring enquiries get written first.",
      },
      {
        slug: "gtm-aeo",
        name: "GTM AEO",
        covers: "Answer engines and AI search visibility (GEO included)",
        seoTitle: "AEO & GEO Agency | iPolygon",
        description:
          "Answer engine and generative engine optimisation that helps ChatGPT, Gemini, Perplexity and Google name your brand.",
        headline: "Get named when buyers ask AI.",
        accent: "ask AI.",
        promise: "We help ChatGPT, Gemini, Perplexity and Google understand your brand and mention it.",
        included: [
          { title: "AI visibility check", text: "We ask the questions your buyers ask and record who gets named, and why." },
          { title: "Answer-ready pages", text: "Clear questions, direct answers and proof, laid out so an engine can quote them." },
          { title: "Brand facts that match", text: "Structured data and consistent details, so AI describes you correctly everywhere." },
          { title: "GEO", text: "Generative engine optimisation: earning mentions in the sources AI tools draw from." },
        ],
        steps: [
          { title: "Ask what buyers ask", text: "We build a list of real buying questions and test it across the main AI tools." },
          { title: "Give a better answer", text: "We rewrite and add pages until yours is the clearest source on the subject." },
          { title: "Track the mentions", text: "We repeat the same questions on a schedule and work on the ones you still miss." },
        ],
        edge: "We test prompts across several AI engines at once and compare which brands and sources they cite.",
      },
      {
        slug: "gtm-social-media",
        name: "GTM Social Media",
        covers: "Content, community, management",
        seoTitle: "Social Media Marketing Agency | iPolygon",
        description: "Social media planned, made, posted and answered for you, with a clear line from followers to enquiries.",
        headline: "Turn followers into real conversations.",
        accent: "real conversations.",
        promise: "We plan, make and publish your content, then stay for the replies.",
        included: [
          { title: "Content", text: "Posts, reels and carousels made for each platform, in a voice that sounds like you." },
          { title: "Community", text: "Comments and messages answered, and warm leads passed to your team." },
          { title: "Management", text: "A clear calendar, approvals in one place, and posts that go out on time." },
          { title: "Insight", text: "What people saved, shared and asked about, turned into next month's plan." },
        ],
        steps: [
          { title: "Find your angle", text: "We study your buyers and competitors, and pick the few topics you should own." },
          { title: "Make a month at a time", text: "You approve one batch. We design, write, schedule and publish it." },
          { title: "Reply and refine", text: "We talk to your audience every week and make more of what starts conversations." },
        ],
        edge: "AI spots rising topics and drafts first versions. People choose, edit and give the final word.",
      },
    ],
  },
  {
    key: "growth",
    slug: "gtm-growth",
    name: "GTM Growth",
    short: "Growth",
    line: "Turn demand into qualified pipeline.",
    plain: "Put the right offer in front of people who are ready to buy, and start the conversation.",
    poweredBy: "AI research, buying signals, personalisation and bid optimisation",
    edge: "Buying Signals & Bid Optimization",
    step: "Win Pipeline",
    services: [
      {
        slug: "gtm-performance-marketing",
        name: "GTM Performance Marketing",
        covers: "Search and social ads, programmatic",
        seoTitle: "Performance Marketing Agency | iPolygon",
        description: "Search ads, social ads and programmatic campaigns measured on leads and sales instead of clicks.",
        headline: "Ads measured in customers, not clicks.",
        accent: "in customers,",
        promise: "Search, social and programmatic ads run as one budget that follows qualified leads.",
        included: [
          { title: "Search ads", text: "Google campaigns that catch people at the moment they are looking." },
          { title: "Social ads", text: "Creative and audiences for Meta, LinkedIn and YouTube, tested every week." },
          { title: "Programmatic", text: "Display and video across the web, aimed at the people who fit your buyer." },
          { title: "Tracking", text: "Clean conversion data from first click to closed sale, so each decision has a reason." },
        ],
        steps: [
          { title: "Set the target", text: "We agree what a good lead is, what it may cost, and how we will count it." },
          { title: "Test small", text: "Several offers, audiences and creatives run side by side on a modest budget." },
          { title: "Scale the winners", text: "Budget follows results. What does not work gets switched off early." },
        ],
        edge: "AI adjusts bids and spots tired ads around the clock, while strategists decide where the budget goes.",
      },
      {
        slug: "gtm-media-buying",
        name: "GTM Media Buying & Selling",
        covers: "OTT, print, influencer, native",
        seoTitle: "Media Buying Agency | iPolygon",
        description: "OTT, print, influencer and native media planned, negotiated and bought as one campaign.",
        headline: "The right screens, pages and people.",
        accent: "pages and people.",
        promise: "We plan, negotiate and book space where your buyers already spend time.",
        included: [
          { title: "OTT", text: "Spots on streaming platforms, chosen by who is watching and where." },
          { title: "Print", text: "Newspapers and magazines that still carry weight with your audience." },
          { title: "Influencer", text: "Creators who fit the brand, with briefs, contracts and content handled." },
          { title: "Native", text: "Stories inside publications people trust, written to be read." },
        ],
        steps: [
          { title: "Map the audience", text: "We find out what your buyers watch, read and follow, and what it costs to be there." },
          { title: "Negotiate and book", text: "One plan, one budget. We compare rates and handle every booking." },
          { title: "Check and adjust", text: "We confirm what ran, compare the response, and shift the next round." },
        ],
        edge: "AI compares audience overlap across channels, so you avoid paying twice to reach the same people.",
      },
      {
        slug: "gtm-outreach",
        name: "GTM Outreach",
        covers: "Lead generation, cold email, LinkedIn",
        seoTitle: "B2B Lead Generation Agency | iPolygon",
        description: "B2B lead generation with researched lists, cold email and LinkedIn outreach that earns replies.",
        headline: "Start conversations with companies that fit.",
        accent: "companies that fit.",
        promise: "We build the list, write the messages and follow up. You step in when someone wants to talk.",
        included: [
          { title: "Lead generation", text: "A researched list of companies and people who match your best customers." },
          { title: "Cold email", text: "Short, relevant emails on a healthy sending setup, so they reach the inbox." },
          { title: "LinkedIn", text: "Profiles, connection requests and messages that read like a person wrote them." },
          { title: "Handover", text: "Interested replies sorted and sent to your team or your CRM with the full story." },
        ],
        steps: [
          { title: "Define the fit", text: "We describe your ideal customer and the signs that show they need you now." },
          { title: "Write and warm up", text: "We prepare domains, messages and follow-ups, then start with small batches." },
          { title: "Learn from replies", text: "Every answer sharpens the list and the message for the next batch." },
        ],
        edge: "AI watches for buying signals such as new roles, funding and hiring, then helps tailor each opening line.",
      },
    ],
  },
  {
    key: "studio",
    slug: "gtm-studio",
    name: "GTM Studio",
    short: "Studio",
    line: "Design brands and high-converting web experiences.",
    plain: "Give buyers a brand they trust and a website that makes saying yes easy.",
    poweredBy: "AI-assisted creative and landing page testing",
    edge: "AI-Assisted Creative & LP Testing",
    step: "Convert Buyers",
    services: [
      {
        slug: "gtm-design",
        name: "GTM Design",
        covers: "Branding, creative, UI/UX",
        seoTitle: "Branding & UI/UX Design Agency | iPolygon",
        description: "Branding, campaign creative and UI/UX design that make a business easy to recognise, trust and use.",
        headline: "Look like the company buyers hope to find.",
        accent: "buyers hope to find.",
        promise: "Brand identity, campaign creative and product design from one team.",
        included: [
          { title: "Branding", text: "Logo, colour, type and voice, with rules your whole team can follow." },
          { title: "Creative", text: "Ads, social posts, decks and print that carry one clear idea." },
          { title: "UI/UX", text: "Screens and flows for websites and apps, tested before anyone builds them." },
          { title: "Design system", text: "Ready-made parts and templates, so new work starts fast and stays on brand." },
        ],
        steps: [
          { title: "Get to the point", text: "We talk to you and your customers, and agree on the one thing to be known for." },
          { title: "Design in the open", text: "You see early directions, not a big reveal. We refine the strongest one together." },
          { title: "Roll it out", text: "Files, templates and guidelines go to your team, along with help using them." },
        ],
        edge: "AI helps us explore more directions early and test creative versions. Designers make every final call.",
      },
      {
        slug: "gtm-websites",
        name: "GTM Websites",
        covers: "Website and landing page development",
        seoTitle: "Website Design & Development | iPolygon",
        description: "Fast websites and landing pages, designed and built to turn visitors into enquiries.",
        headline: "A website that does its share of the selling.",
        accent: "of the selling.",
        promise: "Websites and landing pages that load fast, explain your offer and make the next step obvious.",
        included: [
          { title: "Websites", text: "Designed and built around how your buyers decide, on any screen." },
          { title: "Landing pages", text: "One page, one offer, one action, matched to the ad or email that led there." },
          { title: "Easy editing", text: "Change words and pictures yourself, without calling a developer." },
          { title: "Solid foundations", text: "Speed, accessibility, search basics and analytics in place from day one." },
        ],
        steps: [
          { title: "Plan the path", text: "We map what visitors need to know, in which order, before they get in touch." },
          { title: "Design and build", text: "You review real pages in the browser, not flat pictures." },
          { title: "Launch and improve", text: "We watch where people stop, test a better version and keep the winner." },
        ],
        edge: "AI-assisted testing suggests new headlines and layouts. Real visitors decide which version stays.",
      },
    ],
  },
  {
    key: "intelligence",
    slug: "gtm-intelligence",
    name: "GTM Intelligence",
    short: "Intelligence",
    line: "Build AI workflows, reporting and custom tools.",
    plain: "Let AI handle the busywork, score every lead, and show you what drives revenue.",
    poweredBy: "ICP scoring, attribution and AI agents",
    edge: "ICP Scoring & AI Agents",
    step: "Automate Scale",
    services: [
      {
        slug: "gtm-ai-automation",
        name: "GTM AI Automation",
        covers: "Workflows, AI agents, CRM automation",
        seoTitle: "AI Automation Agency | iPolygon",
        description: "AI agents, workflows and CRM automation that take repeat work off your sales and marketing teams.",
        headline: "Hand the repeat work to AI.",
        accent: "to AI.",
        promise: "AI agents that sort leads, update your CRM and write the weekly report.",
        included: [
          { title: "Workflows", text: "Forms, inbox, calendar and CRM connected, so nobody copies data by hand." },
          { title: "AI agents", text: "Assistants that research leads, draft replies and prepare meetings, within limits you set." },
          { title: "CRM automation", text: "Records, stages and reminders kept up to date without anyone chasing." },
          { title: "Reporting", text: "Channels, pipeline and revenue in one place, with a plain-language summary." },
        ],
        steps: [
          { title: "Watch the work", text: "We list the tasks that eat your week and pick the ones worth automating first." },
          { title: "Build one flow", text: "A single workflow goes live with your team checking every result." },
          { title: "Extend with care", text: "Once it proves reliable, we add the next one and keep watch over them all." },
        ],
        edge: "Agents score each lead against your ideal customer profile (ICP), so sales calls the best ones first.",
      },
      {
        slug: "gtm-ai-software",
        name: "GTM AI Software",
        covers: "Custom AI tools and apps",
        seoTitle: "AI Software Development | iPolygon",
        description: "Custom AI tools and apps, designed and built around the way your team and customers work.",
        headline: "The tool you wish existed, built.",
        accent: "existed, built.",
        promise: "Internal tools, customer apps and AI features that work with your own data.",
        included: [
          { title: "Internal tools", text: "Dashboards, calculators and assistants shaped around how your team works." },
          { title: "Customer apps", text: "Portals, configurators and AI helpers your customers will actually use." },
          { title: "AI features", text: "Search, summaries and recommendations added to software you already have." },
          { title: "Care after launch", text: "Hosting, monitoring and updates, so it keeps working as you grow." },
        ],
        steps: [
          { title: "Prove the idea", text: "A small working version tests the hardest part before you commit to the rest." },
          { title: "Build in short rounds", text: "You use a new version every couple of weeks and steer what comes next." },
          { title: "Launch and support", text: "We train your team, fix what real use reveals and keep improving it." },
        ],
        edge: "We choose the right AI model for each job, and check its answers against real examples before launch.",
      },
    ],
  },
];

export const gtmServices = gtmGroups.flatMap((g) => g.services);

export const groupHref = (group: GtmGroup) => `/services#${group.slug}`;
export const serviceHref = (service: GtmService) => `/services/${service.slug}`;

export const groupOf = (key: GtmGroupKey) => gtmGroups.find((g) => g.key === key)!;

/** A service and the group it belongs to, from the last part of its address. */
export function findService(slug: string) {
  const group = gtmGroups.find((g) => g.services.some((s) => s.slug === slug));
  const service = group?.services.find((s) => s.slug === slug);
  return group && service ? { group, service } : null;
}
