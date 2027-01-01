import {
  about,
  aboutHome,
  approach,
  closing,
  company,
  contact,
  hero,
  impact,
  servicesIntro,
  stats,
  statsHeading,
} from "@/data/siteContent";
import { groupHref, groupOf, type GtmGroup, type GtmGroupKey } from "@/lib/gtm-services";
import type { PageKey } from "./pages";
import { choice, email, group, link, list, longText, maybeText, phone, text, type PropsOf, type Shape } from "./schema";

const ending = (initial: string) => maybeText("Last words in the second colour", initial, 80);
const headingWith = (heading: string, last: string, max = 90) => ({
  heading: longText("Heading", heading, max),
  ending: ending(last),
});
const blueWords = (initial: string) => maybeText("Words of the heading in blue", initial, 80);
const button = (label: string, href: string, name = "Button") => ({
  button: text(`${name} words`, label, 32),
  link: link(`${name} link`, href),
});

/* ---------- Homepage ---------- */

export const heroProps = {
  lineOne: text("Title, first line", hero.lineOne, 22),
  accent: text("Title, coloured line", hero.accent, 18),
  lineThree: text("Title, last line", hero.lineThree, 24),
  tagline: longText("Text", hero.tagline, 220),
  mainButton: text("Main button words", "Start Your GTM Engine", 32),
  mainLink: link("Main button link", "/contact"),
  secondButton: text("Second button words", "Explore GTM Services", 32),
  secondLink: link("Second button link", "#services"),
} satisfies Shape;

/** What a pillar says on the services page. The services under it are always the current list. */
const pillarWords = (g: GtmGroup) => ({
  name: text("Name", g.name, 32),
  headline: longText("Heading", g.line, 80),
  text: longText("Text", g.plain, 140),
  edge: text("Powered by", g.poweredBy, 80),
});
const pillarCard = (key: GtmGroupKey, headline: string, words: string) => {
  const g = groupOf(key);
  return group(g.name, {
    name: text("Name", g.name, 32),
    headline: longText("Heading", headline, 60),
    text: longText("Text", words, 110),
    ...button("Explore", groupHref(g), "Link"),
    cutoutImage: maybeText("Cut-out picture, such as /media/person.png (empty shows the drawing)", "", 80),
  });
};

export const deckProps = {
  title: longText("Heading", servicesIntro.heading, 90),
  titleEnd: ending("four connected parts."),
  visibility: pillarCard(
    "visibility",
    "Be the first brand buyers see.",
    "Show up where people look—on Google, AI answers, and social media.",
  ),
  growth: pillarCard(
    "growth",
    "Reach buyers ready to talk.",
    "Targeted ads, media, and direct outreach that bring real enquiries.",
  ),
  studio: pillarCard(
    "studio",
    "Look sharp. Convert better.",
    "Clean branding and websites built to turn visitors into customers.",
  ),
  intelligence: pillarCard(
    "intelligence",
    "Work faster with smart AI.",
    "Custom AI tools and workflows that cut busywork and track results.",
  ),
} satisfies Shape;

const number = (big: string, small: string) => ({ big: text("Number", big, 7), small: text("Label", small, 24) });

export const revolutionProps = {
  eyebrow: text("Small label", impact.eyebrow, 32),
  ...headingWith(impact.heading, "100+ growing brands."),
  sub: longText("Text", impact.sub, 140),
  reach: group("Card 1, people reached", {
    ...number("10M+", "Real Eyes Reached"),
    note: text("Note", "Organic & paid reach", 34),
    chip1: text("Channel 1", "Google", 10),
    chip2: text("Channel 2", "AI", 10),
    chip3: text("Channel 3", "Social", 10),
  }),
  clients: group("Card 2, businesses helped", {
    ...number("100+", "Businesses Helped"),
    note: text("Note", "Trusted across 9+ years", 34),
    chip1: text("Type 1", "B2B", 11),
    chip2: text("Type 2", "SaaS", 11),
    chip3: text("Type 3", "D2C", 11),
    chip4: text("Type 4", "Enterprise", 11),
  }),
  growth: group("Card 3, with the bars", {
    ...number("1M+", "Revenue Generated"),
    note: text("Note", "Direct sales driven for clients", 34),
    tag: text("Words on the bars", "Client Revenue", 18),
  }),
  team: group("Card 4, with the list", {
    ...number("One", "GTM Team"),
    tag: text("Words on the blue strip", "4 Connected Pillars · Since 2017", 34),
    item1: text("Line 1", "GTM Visibility", 24),
    item2: text("Line 2", "GTM Growth", 24),
    item3: text("Line 3", "GTM Studio", 24),
    item4: text("Line 4", "GTM Intelligence", 24),
  }),
} satisfies Shape;

const aboutStage = (label: string, { label: name, text: words }: { label: string; text: string }) =>
  group(label, { label: text("Small label", name, 24), text: longText("Text", words, 120) });
const aboutCard = (i: number) => {
  const { oldName, oldText, name, text: words } = aboutHome.cards[i];
  return group(`Card ${i + 1}`, {
    name: text("Name", name, 18),
    text: text("Line below", words, 26),
    oldName: text("Before, name (seen while scrolling)", oldName, 18),
    oldText: text("Before, line below", oldText, 30),
  });
};

export const aboutProps = {
  eyebrow: text("Small label", aboutHome.eyebrow, 32),
  ...headingWith(aboutHome.heading, "Zero silos.", 60),
  summary: longText("Text", aboutHome.summary, 200),
  before: aboutStage("Before", aboutHome.before),
  after: aboutStage("After", aboutHome.after),
  card1: aboutCard(0),
  card2: aboutCard(1),
  card3: aboutCard(2),
  card4: aboutCard(3),
  badge: text("Words under the diagram", aboutHome.badge, 56),
  proof1: text("Fact 1", aboutHome.proof[0], 16),
  proof2: text("Fact 2", aboutHome.proof[1], 16),
  proof3: text("Fact 3", aboutHome.proof[2], 16),
  ...button("More About Us", "/about", "Link"),
} satisfies Shape;

/** One step beside the pinned frame. */
const stepShape = {
  caption: maybeText("Small label", "Next Step", 28),
  title: text("Title", "Add a title", 60),
  text: longText("Text", "Say what happens in this step, in one or two short lines.", 240),
  drawing: choice(
    "Drawing",
    { auto: "Follows the order of the steps", blueprint: "Plan", launch: "Launch", compound: "Growth" },
    "auto",
  ),
  chip: maybeText("Short line on the drawing", "", 40),
} satisfies Shape;

export const approachProps = {
  eyebrow: text("Small label", approach.eyebrow, 32),
  ...headingWith(approach.heading, "feel complicated."),
  steps: list(
    "Steps",
    stepShape,
    approach.items.map((item) => ({ ...item })),
    [2, 5],
  ),
} satisfies Shape;

export const closingProps = {
  eyebrow: text("Small label", closing.eyebrow, 32),
  heading: longText("Heading", closing.heading, 90),
  ending: blueWords("Go-To-Market"),
  sub: longText("Text", closing.sub, 200),
  ...button("Book a GTM Call", "/contact"),
  button2: maybeText("Second button words (empty hides it)", "Explore All 10 Services", 32),
  link2: link("Second button link", "/services"),
  look: choice("Look", { dark: "Dark panel", light: "Light strip" }, "dark"),
  space: choice("Space above", { none: "None", medium: "Medium", large: "Large" }, "none"),
} satisfies Shape;

/* ---------- Other pages ---------- */

/** The opening of an inner page. */
const pageHero = (label: string, title: string, blue: string, words: string) =>
  ({
    label: text("Small label", label, 32),
    title: longText("Heading", title, 90),
    ending: blueWords(blue),
    text: { ...longText("Text", words, 260), optional: true },
  }) satisfies Shape;

export const aboutHeroProps = {
  ...pageHero(about.eyebrow, about.heading, "work as one.", about.body),
  ...button("Book a GTM Call", "/contact"),
} satisfies Shape;

export const aboutPrinciplesProps = {
  eyebrow: text("Small label", about.principles.eyebrow, 32),
  heading: longText("Heading", about.principles.heading, 90),
  ending: blueWords("kept every day."),
  items: list(
    "Rows",
    { title: text("Title", "Add a title", 40), text: longText("Text", "Say it in one short line.", 160) },
    about.principles.items.map((item) => ({ ...item })),
    [1, 8],
  ),
} satisfies Shape;

export const aboutPlaceProps = {
  eyebrow: text("Small label", about.place.eyebrow, 32),
  heading: longText("Heading", about.place.heading, 90),
  ending: blueWords("heart of BKC."),
  address: longText("Address", company.address.join(", "), 200),
  ...button("Plan a Visit", "/contact"),
} satisfies Shape;

export const aboutStatsProps = {
  heading: longText("Small heading", statsHeading, 90),
  numbers: list(
    "Numbers",
    {
      big: text("Number", "100+", 7),
      label: text("Label", "What it counts", 32),
      note: maybeText("Note", "Say where the number comes from", 80),
    },
    [...stats],
    [1, 6],
  ),
} satisfies Shape;

const pillarRow = (key: GtmGroupKey) => {
  const g = groupOf(key);
  return group(g.name, pillarWords(g));
};

export const servicesListProps = {
  visibility: pillarRow("visibility"),
  growth: pillarRow("growth"),
  studio: pillarRow("studio"),
  intelligence: pillarRow("intelligence"),
} satisfies Shape;

export const contactFormProps = {
  eyebrow: text("Small label", contact.eyebrow, 32),
  heading: longText("Heading", contact.heading, 90),
  ending: blueWords("Go-To-Market."),
  sub: longText("Text", contact.sub, 200),
  details: group("Your details", {
    name: text("Business name", `${company.brand} (${company.legal})`, 60),
    emailLabel: text("Email label", "Email", 24),
    email: email("Email address", company.email),
    phoneLabel: text("Phone label", "Phone", 24),
    phone: phone("Phone number", company.phone),
    officeLabel: text("Office label", "Studio", 24),
    office: longText("Office address", company.address.join(", "), 200),
  }),
  next: group("What happens next", {
    title: text("Heading", "What happens next", 40),
    step1: text("Step 1", contact.steps[0], 28),
    step2: text("Step 2", contact.steps[1], 28),
    step3: text("Step 3", contact.steps[2], 28),
  }),
  form: group("Form", {
    name: text("Name label", "Name", 32),
    email: text("Email label", "Email", 32),
    phone: text("Phone label", "Phone", 32),
    message: text("Message label", "Message", 32),
    button: text("Button words", "Send Message", 32),
  }),
  done: group("After sending", {
    title: text("Heading", "Your message is ready.", 60),
    text: longText("Text", "We have filled it in for you in your email. Press send there and it will reach our team.", 240),
    help: text("Words before your email address", "Nothing opened? Write to us at", 80),
    back: text("Back link", "Back to the form", 32),
  }),
} satisfies Shape;

/* ---------- Blocks for any page ---------- */

const background = choice("Background", { paper: "Light grey", cream: "Soft grey", navy: "Navy" }, "paper");
const align = choice("Place", { center: "Middle", left: "Left" }, "center");
const buttonOn = choice("Show the button", { yes: "Yes", no: "No" }, "yes");

export const sectionHeadingProps = {
  eyebrow: maybeText("Small label", "A SMALL LABEL", 32),
  heading: longText("Heading", "Add your heading here.", 90),
  ending: ending("heading here."),
  text: { ...longText("Text", "Use this space to say what comes next in one or two short lines.", 300), optional: true },
  align,
  background,
} satisfies Shape;

export const richTextProps = {
  parts: list(
    "Parts",
    {
      style: choice("Type", { paragraph: "Paragraph", heading: "Heading", bullet: "Dot list", number: "Number list" }, "paragraph"),
      text: longText("Text", "Write something here.", 1200),
    },
    [
      { style: "heading", text: "A short heading" },
      { style: "paragraph", text: "Write a few friendly lines here. Short sentences are easy to read." },
      { style: "bullet", text: "Your first point" },
      { style: "bullet", text: "Your second point" },
    ],
    [1, 40],
  ),
  align: choice("Place", { left: "Left", center: "Middle" }, "left"),
  background,
} satisfies Shape;

export const featureCardsProps = {
  heading: maybeText("Heading", "What you get.", 90),
  cards: list(
    "Cards",
    {
      title: text("Title", "Card title", 50),
      text: longText("Text", "Say one helpful thing here.", 220),
    },
    [
      { title: "First thing", text: "Tell people the first thing they should know." },
      { title: "Second thing", text: "Tell people the second thing they should know." },
      { title: "Third thing", text: "Tell people the third thing they should know." },
    ],
    [1, 9],
  ),
  background,
} satisfies Shape;

export const imageTextProps = {
  drawing: choice(
    "Drawing",
    { visibility: "GTM Visibility", growth: "GTM Growth", studio: "GTM Studio", intelligence: "GTM Intelligence" },
    "visibility",
  ),
  side: choice("Drawing side", { left: "Left", right: "Right" }, "left"),
  heading: longText("Heading", "A drawing and a few words.", 90),
  text: longText("Text", "Use this space to explain the drawing in simple words.", 500),
  buttonOn,
  ...button("Contact Us", "/contact"),
  background,
} satisfies Shape;

export const bannerProps = {
  heading: longText("Heading", "Would you like to talk?", 90),
  text: longText("Text", "Send us a message and we will get back to you.", 200),
  ...button("Contact Us", "/contact"),
  color: choice("Colour", { blue: "Main colour", navy: "Navy", cream: "Soft grey" }, "blue"),
} satisfies Shape;

export const spacerProps = {
  size: choice("Space", { small: "Small", medium: "Medium", large: "Large" }, "medium"),
  background,
} satisfies Shape;

/* ---------- The list ---------- */

const block = <const S extends Shape>(label: string, props: S, generic = false) => ({ label, props, generic });

export const blocks = {
  HeroSection: block("Opening", heroProps),
  CardSwipeServicesSection: block("GTM pillars", deckProps),
  CircularRevolutionSection: block("Moving numbers", revolutionProps),
  AboutBentoSection: block("About us", aboutProps),
  PinnedApproachSection: block("Our approach", approachProps),
  ClosingCtaSection: block("Closing invitation", closingProps),
  AboutHeroSection: block("Opening", aboutHeroProps),
  AboutPrinciplesSection: block("How we operate", aboutPrinciplesProps),
  AboutPlaceSection: block("Where we work", aboutPlaceProps),
  AboutStatsSection: block("Numbers", aboutStatsProps),
  ServicesHeroSection: block("Opening", pageHero("SERVICES", servicesIntro.title, "Ten GTM services.", servicesIntro.sub)),
  ServicesListSection: block("Service list", servicesListProps),
  ContactFormSection: block("Contact form", contactFormProps),
  SectionHeading: block("Heading", sectionHeadingProps, true),
  RichTextBlock: block("Text", richTextProps, true),
  FeatureCardsGrid: block("Cards", featureCardsProps, true),
  ImageTextSplit: block("Drawing and text", imageTextProps, true),
  CTABanner: block("Banner with button", bannerProps, true),
  SpacerBlock: block("Empty space", spacerProps, true),
};

export type BlockName = keyof typeof blocks;
export type BlockProps<N extends BlockName> = PropsOf<(typeof blocks)[N]["props"]>;
export const genericBlocks = (Object.keys(blocks) as BlockName[]).filter((name) => blocks[name].generic);

/** The sections that belong to each page, in their built-in order. */
export const pageBlocks: Record<PageKey, BlockName[]> = {
  home: [
    "HeroSection",
    "CardSwipeServicesSection",
    "CircularRevolutionSection",
    "AboutBentoSection",
    "PinnedApproachSection",
    "ClosingCtaSection",
  ],
  about: ["AboutHeroSection", "AboutStatsSection", "AboutPrinciplesSection", "AboutPlaceSection", "ClosingCtaSection"],
  services: ["ServicesHeroSection", "ServicesListSection", "ClosingCtaSection"],
  contact: ["ContactFormSection"],
};

/** A section its page cannot do without. It appears exactly once: it cannot be deleted, copied or left out. */
export const requiredBlock: Partial<Record<PageKey, BlockName>> = { contact: "ContactFormSection" };
