import { blocks, pageBlocks, requiredBlock, type BlockName } from "./blocks";
import type { PageKey } from "./pages";
import { check, resolve } from "./schema";

/** The shape Puck saves: blocks from top to bottom, each with an id and its own props. */
export type PageBlock = { type: BlockName; props: { id: string } & Record<string, unknown> };
export type PageData = { root: { props: Record<string, never> }; content: PageBlock[] };

const MAX_BLOCKS = 60;
const isId = (v: unknown): v is string => typeof v === "string" && /^[\w-]{1,100}$/.test(v);

/** `space` is the room above the closing invitation, which depends on what stands before it. */
const start = (key: PageKey, space = "none"): PageData => ({
  root: { props: {} },
  content: pageBlocks[key].map((type) => ({
    type,
    props: {
      ...resolve(blocks[type].props, type === "ClosingCtaSection" ? { space } : undefined),
      id: `${key}-${type}`,
    },
  })),
});

/** The site as it is built. Shown until something is published, and again after a reset. */
export const defaultPages: Record<PageKey, PageData> = {
  home: start("home"),
  about: start("about", "large"),
  services: start("services"),
  "services-marketing": start("services-marketing", "medium"),
  "services-designing": start("services-designing"),
  contact: start("contact"),
};

const contentOf = (raw: unknown) => {
  const content = (raw as PageData | null)?.content;
  return Array.isArray(content) ? content : null;
};

/** A page that is safe to show, from anything saved. Unknown blocks are left out; null means nothing usable is left. */
export function resolvePage(key: PageKey, raw: unknown): PageData | null {
  const seen = new Set<string>();
  const content = (contentOf(raw) ?? []).slice(0, MAX_BLOCKS).flatMap((block): PageBlock[] => {
    const id = block?.props?.id;
    if (!isAllowed(key, block?.type) || !isId(id) || seen.has(id)) return [];
    seen.add(id);
    return [{ type: block.type, props: { ...resolve(blocks[block.type].props, block.props), id } }];
  });
  const needed = requiredBlock[key];
  if (needed && !content.some((block) => block.type === needed)) return null;
  return content.length ? { root: { props: {} }, content } : null;
}

/** Checks a page before it is saved, and keeps only what the blocks know. */
export function checkPage(key: PageKey, raw: unknown): { problems: string[]; keep: PageData } {
  const problems: string[] = [];
  const keep: PageData = { root: { props: {} }, content: [] };
  const content = contentOf(raw);
  if (!content) return { problems: ["The page is not readable."], keep };
  if (!content.length) problems.push("Keep at least one section on the page.");
  if (content.length > MAX_BLOCKS) return { problems: [`Use ${MAX_BLOCKS} sections or fewer.`], keep };

  const needed = requiredBlock[key];
  if (needed && content.filter((block) => block?.type === needed).length !== 1) {
    problems.push(`${blocks[needed].label}: keep this section on the page, once. Visitors use it to reach you.`);
  }

  const seen = new Set<string>();
  for (const block of content) {
    const id = block?.props?.id;
    if (!isAllowed(key, block?.type)) {
      problems.push("One section does not belong on this page.");
    } else if (!isId(id) || seen.has(id)) {
      problems.push(`${blocks[block.type].label}: this section is damaged. Delete it and add it again.`);
    } else {
      seen.add(id);
      const checked = check(blocks[block.type].props, block.props, blocks[block.type].label);
      problems.push(...checked.problems);
      keep.content.push({ type: block.type, props: { ...checked.keep, id } });
    }
  }
  return { problems, keep };
}

const isAllowed = (key: PageKey, type: unknown): type is BlockName =>
  typeof type === "string" &&
  Object.hasOwn(blocks, type) &&
  (blocks[type as BlockName].generic || pageBlocks[key].includes(type as BlockName));
