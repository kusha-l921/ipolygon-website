import "server-only";
import { revalidatePath, revalidateTag } from "next/cache";
import { refuseOtherSites, requireStudioAuth } from "./auth";
import { defaultPages, checkPage, resolvePage, type PageData } from "./pageData";
import { isPageKey, pages, type PageKey } from "./pages";
import { json, readBody } from "./respond";
import { readRecord, StorageMissingError, storageReady, writeRecord, type StudioRecord } from "./storage";
import { checkTheme, defaultTheme, resolveTheme, type Theme } from "./theme";

/** A page or the theme. Both are saved, published, rolled back and reset in exactly the same way. */
type StudioDocument<T> = {
  key: string;
  /** What the site shows when nothing has been published. */
  original: T;
  check: (raw: unknown) => { problems: string[]; keep: T };
  /** Makes an older saved version readable by today's editor. */
  open: (saved: T) => T;
  refresh: () => void;
};

export const pageRecordKey = (key: PageKey) => `studio:page:${key}`;
export const themeRecordKey = "studio:theme:global";

/** `expire: 0` matters: without it, the next visitor would still be given the old version once. */
const drop = (tag: string) => revalidateTag(tag, { expire: 0 });

const pageDocument = (key: PageKey): StudioDocument<PageData> => ({
  key: pageRecordKey(key),
  original: defaultPages[key],
  check: (raw) => checkPage(key, raw),
  open: (saved) => resolvePage(key, saved) ?? defaultPages[key],
  refresh: () => {
    drop(pageRecordKey(key));
    revalidatePath(pages[key].path);
  },
});

const themeDocument: StudioDocument<Theme> = {
  key: themeRecordKey,
  original: defaultTheme,
  check: checkTheme,
  open: resolveTheme,
  refresh: () => {
    drop(themeRecordKey);
    revalidatePath("/", "layout");
  },
};

const equal = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

function describe<T>(doc: StudioDocument<T>, record: StudioRecord<T>) {
  const live = record.published ?? doc.original;
  return {
    data: doc.open(record.draft ?? live),
    status: {
      changed: record.draft !== null && !equal(record.draft, live),
      customised: record.published !== null,
      canRollback: record.previousPublished !== null,
      updatedAt: record.updatedAt,
      publishedAt: record.publishedAt,
      storageReady: storageReady(),
    },
  };
}

type Action = "read" | "draft" | "publish" | "rollback" | "reset";

async function run<T>(doc: StudioDocument<T>, action: Action, request: Request): Promise<Response> {
  if (action === "read") return json(describe(doc, await readRecord<T>(doc.key)));
  if (!storageReady()) throw new StorageMissingError();

  let draft: T | null = null;
  if (action === "draft") {
    const read = await readBody(request);
    if ("refusal" in read) return read.refusal;
    const { problems, keep } = doc.check((read.body as { data?: unknown } | null)?.data);
    if (problems.length) return json({ error: problems[0], problems: problems.slice(0, 20) }, 400);
    draft = keep;
  }

  const record = await readRecord<T>(doc.key);
  const live = record.published ?? doc.original;
  const now = new Date().toISOString();
  let next: StudioRecord<T>;

  switch (action) {
    case "draft":
      next = { ...record, draft, updatedAt: now };
      break;
    case "publish": {
      if (!record.draft) return json({ error: "Save a draft first, then publish it." }, 409);
      // Checked again, because the rules may have changed since the draft was saved.
      const { problems, keep } = doc.check(record.draft);
      if (problems.length) return json({ error: problems[0], problems: problems.slice(0, 20) }, 400);
      if (equal(keep, live)) return json({ error: "This version is already live." }, 409);
      next = { ...record, draft: keep, published: keep, previousPublished: live, updatedAt: now, publishedAt: now };
      break;
    }
    case "rollback": {
      if (!record.previousPublished) return json({ error: "There is no earlier version to go back to." }, 409);
      // Unpublished work is kept. A draft that only mirrors the live version follows it back.
      const unsent = record.draft && !equal(record.draft, live);
      next = {
        draft: unsent ? record.draft : record.previousPublished,
        published: record.previousPublished,
        previousPublished: live,
        updatedAt: now,
        publishedAt: now,
      };
      break;
    }
    case "reset":
      next = {
        draft: null,
        published: null,
        previousPublished: record.published ?? record.previousPublished,
        updatedAt: now,
        publishedAt: record.published ? now : record.publishedAt,
      };
      break;
  }

  await writeRecord(doc.key, next);
  if (action !== "draft") doc.refresh();
  return json(describe(doc, next));
}

async function guarded(action: Action, request: Request, work: () => Promise<Response>) {
  const refusal = (await requireStudioAuth()) ?? (action === "read" ? null : refuseOtherSites(request));
  if (refusal) return refusal;
  try {
    return await work();
  } catch (error) {
    if (error instanceof StorageMissingError) return json({ error: error.message }, 503);
    console.error(`Studio: ${action} failed.`, error);
    return json({ error: "The studio could not reach its storage. Nothing was changed. Please try again." }, 502);
  }
}

export const themeRoute = (action: Action) => (request: Request) =>
  guarded(action, request, () => run(themeDocument, action, request));

export const pageRoute = (action: Action) => (request: Request, { params }: { params: Promise<{ pageKey: string }> }) =>
  guarded(action, request, async () => {
    const { pageKey } = await params;
    if (!isPageKey(pageKey)) return json({ error: "There is no such page." }, 404);
    return run(pageDocument(pageKey), action, request);
  });
