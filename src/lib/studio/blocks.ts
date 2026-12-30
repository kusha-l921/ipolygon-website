import {
  about,
  approach,
  closing,
  company,
  contact,
  hero,
  impact,
  reach,
  services,
  servicesIntro,
  stats,
  statsHeading,
} from "@/data/siteContent";
import type { FilmName, PictureName } from "@/lib/media";
import type { PageKey } from "./pages";
import { choice, email, film, group, link, list, longText, maybeText, phone, picture, text, type PropsOf, type Shape } from "./schema";

const [marketing, social, design] = services;
const ending = (initial: string) => maybeText("Last words in the second colour", initial, 80);
const headingWith = (heading: string, last: string, max = 90) => ({
  heading: longText("Heading", heading, max),
  ending: ending(last),
});
const button = (label: string, href: string, name = "Button") => ({
  button: text(`${name} words`, label, 32),
  link: link(`${name} link`, href),
});

/* ---------- Scenes: the pictures and films with words on them ---------- */

const photo = (name: PictureName) => ({ picture: picture("Picture", name) });
const postCard = (label: string, words: string, name: PictureName) =>
  group(label, { words: text("Words", words, 16), picture: picture("Picture", name) });
const day = (i: number, name: string, what: string, photoName: PictureName) =>
  group(`Day ${i}`, { day: text("Day", name, 9), what: text("Words", what, 28), picture: picture("Picture", photoName) });

/** What an editor can change in each kind of scene. components/visuals/scenes.tsx draws them. */
export const sceneShapes = {
  photo: (name: PictureName, chip: string) => ({ ...photo(name), chip: maybeText("Short line on the picture", chip, 40) }),
  flow: (name: FilmName) => ({
    film: film("Card film", name),
    title: text("Card title", "iPolygon working...", 24),
    step1: text("Step 1", "Spot who needs what you sell", 32),
    step2: text("Step 2", "Show up right where they look", 32),
    step3: text("Step 3", "Track every real enquiry", 32),
  }),
  post: (name: FilmName, photoName: PictureName) => ({
    film: film("Card film", name),
    photo: picture("Picture in the post", photoName),
    post: longText("Words on the post", "Good work\ndeserves to\nbe seen.", 42),
    say1: text("Customer says", "I saw your post.", 34),
    say2: text("Customer asks", "Are you open today?", 34),
    reply: text("You reply", "Yes! Come by.", 34),
    say3: text("Customer answers", "I'll take two.", 34),
  }),
  brand: (name: FilmName) => ({
    film: film("Card film", name),
    line1: text("Printed card, first line", "Look sharp.", 18),
    line2: text("Printed card, coloured line", "Be remembered.", 18),
  }),
  search: (name: PictureName) => ({
    ...photo(name),
    ask: text("Words in the search", "Who can help me near here?", 32),
    title: text("First answer", "You, near the top", 24),
    text: text("Line below it", "Easy to find, and easy to get in touch with.", 60),
  }),
  test: (name: PictureName) => ({
    ...photo(name),
    idea: text("Words at the top", "One small idea", 22),
    good: text("Left card, small line", "People like it", 24),
    goodThen: text("Left card, big line", "We do more", 16),
    bad: text("Right card, small line", "People don't", 24),
    badThen: text("Right card, big line", "We stop", 16),
  }),
  week: (name: PictureName) => ({
    ...photo(name),
    title: text("Words at the top", "Your week, planned", 30),
    day1: day(1, "Mon", "A helpful tip", "planTip"),
    day2: day(2, "Wed", "Your latest work", "planWork"),
    day3: day(3, "Fri", "A question, answered", "planQuestion"),
  }),
  chat: (name: PictureName) => ({
    ...photo(name),
    title: text("Words at the top", "Someone always answers", 32),
    ask: text("Customer asks", "Do you have this in blue?", 44),
    reply: text("You reply", "Yes, we do. Shall we keep one for you?", 54),
    thanks: text("Customer answers", "Yes please, thank you!", 44),
    bye: text("You end with", "Done. See you soon.", 44),
  }),
  fan: (name: PictureName) => ({
    ...photo(name),
    left: postCard("Left post", "Look great.", "postLookGreat"),
    right: postCard("Right post", "Keep growing.", "postKeepGrowing"),
    front: postCard("Front post", "Get found.", "postGetFound"),
  }),
};

/* ---------- Homepage ---------- */

export const heroProps = {
  titleTop: text("Title, first line", hero.titleTop, 32),
  titleBottom: text("Title, second line", hero.titleBottom, 26),
  titleAccent: text("Coloured last word", hero.titleAccent, 16),
  sub: longText("Text", hero.sub, 220),
  ...button("Contact Us", "/contact", "Main button"),
  secondButton: text("Second button words", "Explore Services", 32),
  secondLink: link("Second button link", "#services"),
  film: film("Background film", "hero"),
} satisfies Shape;

const deckCard = (service: typeof marketing) => ({
  name: text("Small label", service.name, 32),
  headline: longText("Heading", service.headline, 80),
  text: longText("Text", service.short, 160),
  ...button("Learn More", service.href, "Link"),
});

export const deckProps = {
  ...headingWith(servicesIntro.heading, "help your business grow."),
  sub: longText("Text", servicesIntro.sub, 180),
  first: group("Card 1", {
    ...deckCard(marketing),
    ...sceneShapes.flow("marketing"),
  }),
  second: group("Card 2", {
    ...deckCard(social),
    ...sceneShapes.post("social", "post"),
  }),
  third: group("Card 3", {
    ...deckCard(design),
    ...sceneShapes.brand("design"),
  }),
} satisfies Shape;

const number = (label: string, big: string, small: string, name: Parameters<typeof picture>[1]) => ({
  big: text("Number", big, 7),
  small: text(label, small, 24),
  picture: picture("Picture", name),
});

export const revolutionProps = {
  ...headingWith(impact.heading, "growing businesses."),
  reach: group("Card 1", { ...number("Label", "10M+", "Real Eyes Reached", "reach"), note: text("Note", "Visits to our clients", 28) }),
  clients: group("Card 2", { ...number("Label", "100+", "Businesses Helped", "clients"), note: text("Note", "They trusted us to grow", 28) }),
  growth: group("Card 3, with the line", number("Label", "1M+", "Revenue Generated", "growth")),
  team: group("Card 4, with the list", {
    ...number("Label", "One", "Dedicated Team", "team"),
    item1: text("Line 1", "Marketing", 24),
    item2: text("Line 2", "Social Media", 24),
    item3: text("Line 3", "Brand & Design", 24),
  }),
} satisfies Shape;

export const reachProps = {
  ...headingWith(reach.heading, "from Mumbai and beyond."),
  sub: longText("Text", reach.sub, 180),
  ...button("Read More About Us", "/about"),
} satisfies Shape;

const value = (i: number, name: Parameters<typeof picture>[1]) =>
  group(`Card ${i + 1}`, {
    title: text("Title", about.values[i].title, 40),
    text: longText("Text", about.values[i].text, 160),
    picture: picture("Picture", name),
  });

export const aboutProps = {
  eyebrow: text("Small label", about.eyebrow, 32),
  ...headingWith(about.heading, "real business."),
  picture: picture("Picture", "studio"),
  body: longText("Text", about.body, 700),
  ...button("Read More About Us", "/about"),
  card1: value(0, "numbers"),
  card2: value(1, "oneRoof"),
  card3: value(2, "simple"),
} satisfies Shape;

/** One step beside the pinned frame. `picture` and `chip` replace those of the built-in scene. */
const stepShape = {
  caption: maybeText("Small label", "Next Step", 28),
  title: text("Title", "Add a title", 60),
  text: longText("Text", "Say what happens in this step, in one or two short lines.", 240),
  picture: picture("Picture", "buyers"),
  chip: maybeText("Short line on the picture", "", 40),
} satisfies Shape;

export const approachProps = {
  eyebrow: text("Small label", approach.eyebrow, 32),
  ...headingWith(approach.heading, "feel complicated."),
  steps: list(
    "Steps",
    stepShape,
    [
      { ...pick(0), picture: "trust", chip: "Clear at first sight" },
      { ...pick(1), picture: "buyers", chip: "Real buyers, not empty likes" },
      { ...pick(2), picture: "improve", chip: "A little better every month" },
    ],
    [2, 5],
  ),
} satisfies Shape;
function pick(i: number) {
  const { caption, title, text } = approach.items[i];
  return { caption, title, text };
}

export const closingProps = {
  ...headingWith(closing.heading, "grow your business?"),
  sub: longText("Text", closing.sub, 200),
  ...button("Contact Us", "/contact"),
  film: film("Background film", "cta"),
  space: choice("Space above", { none: "None", medium: "Medium", large: "Large" }, "none"),
} satisfies Shape;

/* ---------- Other pages ---------- */

/** The opening of an inner page. */
const pageHero = (label: string, title: string, words: string, name: PictureName, tone: "dark" | "light" = "dark") =>
  ({
    label: text("Small label", label, 32),
    title: longText("Heading", title, 90),
    text: { ...longText("Text", words, 260), optional: true },
    picture: picture("Background picture", name),
    tone: choice("Picture is", { dark: "Dark, with light words", light: "Bright, with dark words" }, tone),
  }) satisfies Shape;

export const aboutStoryProps = {
  body: longText("Text", about.body, 700),
  picture: picture("Picture", "loft"),
  mission: group("Mission", { title: text("Title", "Our mission", 40), text: longText("Text", about.mission, 320) }),
  vision: group("Vision", {
    title: text("Title", "Our vision", 40),
    text: longText("Text", about.vision, 320),
    picture: picture("Background picture", "vision"),
  }),
} satisfies Shape;

export const aboutStatsProps = {
  heading: longText("Heading", statsHeading, 90),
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

const serviceRow = <const S extends Shape>(service: typeof marketing, scene: S) =>
  group(service.name, {
    name: text("Heading", service.name, 40),
    copy: longText("Text", service.copy, 300),
    points: list("Points", { text: text("Point", "One thing we do", 48) }, service.items.map((i) => ({ text: i.title })), [1, 8]),
    ...button("Learn More", service.href),
    scene: group("Moving picture", scene),
  });

export const servicesListProps = {
  first: serviceRow(marketing, sceneShapes.flow("servicesMarketing")),
  second: serviceRow(social, sceneShapes.post("servicesSocial", "postServices")),
  third: serviceRow(design, sceneShapes.brand("servicesDesign")),
} satisfies Shape;

const step = <const S extends Shape>(i: number, { title, text: words }: (typeof marketing)["items"][number], scene: S) =>
  group(`Step ${i}`, {
    title: text("Title", title, 60),
    text: longText("Text", words, 240),
    show: choice("Show this step", { yes: "Yes", no: "No" }, "yes"),
    scene: group("Picture", scene),
  });
/** Steps an editor adds below the built-in ones. */
const moreSteps = list(
  "More steps",
  {
    title: text("Title", "Add a title", 60),
    text: longText("Text", "Say what happens in this step, in one or two short lines.", 240),
    ...sceneShapes.photo("customers", ""),
  },
  [],
  [0, 4],
);

export const marketingStepsProps = {
  heading: longText("Heading", marketing.itemsHeading, 90),
  step1: step(1, marketing.items[0], sceneShapes.photo("customers", "Real buyers, not empty likes")),
  step2: step(2, marketing.items[1], sceneShapes.search("found")),
  step3: step(3, marketing.items[2], sceneShapes.test("tests")),
  step4: step(4, marketing.items[3], sceneShapes.photo("report", "A little better every month")),
  more: moreSteps,
} satisfies Shape;

export const socialStepsProps = {
  label: text("Small label", social.name, 32),
  heading: longText("Heading", social.headline, 90),
  text: longText("Text", social.copy, 300),
  step1: step(1, social.items[0], sceneShapes.week("plan")),
  step2: step(2, social.items[1], sceneShapes.post("storySocial", "postStory")),
  step3: step(3, social.items[2], sceneShapes.chat("chat")),
  more: moreSteps,
} satisfies Shape;

export const designStepsProps = {
  heading: longText("Heading", design.itemsHeading, 90),
  step1: step(1, design.items[0], sceneShapes.photo("logo", "Clear at first sight")),
  step2: step(2, design.items[1], sceneShapes.brand("storyBrand")),
  step3: step(3, design.items[2], sceneShapes.fan("posts")),
  more: moreSteps,
} satisfies Shape;

export const contactFormProps = {
  details: group("Your details", {
    name: text("Business name", `${company.brand} (${company.legal})`, 60),
    emailLabel: text("Email label", "Email", 24),
    email: email("Email address", company.email),
    phoneLabel: text("Phone label", "Phone", 24),
    phone: phone("Phone number", company.phone),
    officeLabel: text("Office label", "Office", 24),
    office: longText("Office address", company.address.join(", "), 200),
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

const background = choice("Background", { paper: "White", cream: "Warm", navy: "Navy" }, "paper");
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
  picture: picture("Picture", "loft"),
  side: choice("Picture side", { left: "Left", right: "Right" }, "left"),
  heading: longText("Heading", "A picture and a few words.", 90),
  text: longText("Text", "Use this space to explain the picture in simple words.", 500),
  buttonOn,
  ...button("Contact Us", "/contact"),
  background,
} satisfies Shape;

export const bannerProps = {
  heading: longText("Heading", "Would you like to talk?", 90),
  text: longText("Text", "Send us a message and we will get back to you.", 200),
  ...button("Contact Us", "/contact"),
  color: choice("Colour", { blue: "Main colour", navy: "Navy", cream: "Warm" }, "blue"),
} satisfies Shape;

export const spacerProps = {
  size: choice("Space", { small: "Small", medium: "Medium", large: "Large" }, "medium"),
  background,
} satisfies Shape;

/* ---------- The list ---------- */

const block = <const S extends Shape>(label: string, props: S, generic = false) => ({ label, props, generic });

export const blocks = {
  HeroSection: block("Opening", heroProps),
  CardSwipeServicesSection: block("Service cards", deckProps),
  CircularRevolutionSection: block("Moving numbers", revolutionProps),
  DotMatrixReachSection: block("World map", reachProps),
  AboutBentoSection: block("About us cards", aboutProps),
  PinnedApproachSection: block("Our approach", approachProps),
  ClosingCtaSection: block("Closing invitation", closingProps),
  AboutHeroSection: block("Opening", pageHero(about.eyebrow, about.heading, "", "aboutHero")),
  AboutStorySection: block("Our story", aboutStoryProps),
  AboutStatsSection: block("Numbers", aboutStatsProps),
  ServicesHeroSection: block("Opening", pageHero("SERVICES", servicesIntro.heading, servicesIntro.sub, "servicesHero")),
  ServicesListSection: block("Service list", servicesListProps),
  MarketingHeroSection: block("Opening", pageHero(marketing.name, marketing.headline, marketing.copy, "marketingBanner")),
  MarketingStepsSection: block("Marketing steps", marketingStepsProps),
  SocialMediaSection: block("Social media steps", socialStepsProps),
  DesigningHeroSection: block("Opening", pageHero(design.name, design.headline, design.copy, "designBanner", "light")),
  DesigningStepsSection: block("Design steps", designStepsProps),
  ContactHeroSection: block("Opening", pageHero(contact.eyebrow, contact.heading, closing.sub, "contactHero")),
  ContactFormSection: block("Contact form", contactFormProps),
  SectionHeading: block("Heading", sectionHeadingProps, true),
  RichTextBlock: block("Text", richTextProps, true),
  FeatureCardsGrid: block("Cards", featureCardsProps, true),
  ImageTextSplit: block("Picture and text", imageTextProps, true),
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
    "DotMatrixReachSection",
    "AboutBentoSection",
    "PinnedApproachSection",
    "ClosingCtaSection",
  ],
  about: ["AboutHeroSection", "AboutStorySection", "AboutStatsSection", "ClosingCtaSection"],
  services: ["ServicesHeroSection", "ServicesListSection", "ClosingCtaSection"],
  "services-marketing": ["MarketingHeroSection", "MarketingStepsSection", "SocialMediaSection", "ClosingCtaSection"],
  "services-designing": ["DesigningHeroSection", "DesigningStepsSection", "ClosingCtaSection"],
  contact: ["ContactHeroSection", "ContactFormSection"],
};

/** A section its page cannot do without. It appears exactly once: it cannot be deleted, copied or left out. */
export const requiredBlock: Partial<Record<PageKey, BlockName>> = { contact: "ContactFormSection" };
