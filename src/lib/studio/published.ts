import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { pageRecordKey, themeRecordKey } from "./documents";
import { resolvePage, type PageData } from "./pageData";
import type { PageKey } from "./pages";
import { readRecord } from "./storage";
import { resolveTheme, type Theme } from "./theme";

/*
 * What visitors see. Kept until something is published, rolled back or reset.
 * If storage cannot be reached, the built-in design is shown and looked at again within a minute or so.
 */

/*
 * With `expire` equal to `revalidate`, Next leaves "stale-while-revalidate" out of the response. Browsers that
 * see it may show their own old copy once more after something is published.
 */
const month = 60 * 60 * 24 * 30;
const untilPublished = { stale: 300, revalidate: month, expire: month };

/** The published page, or null when it still has its built-in design. */
export async function getPublishedPage(key: PageKey): Promise<PageData | null> {
  "use cache";
  cacheTag(pageRecordKey(key));
  try {
    const { published } = await readRecord<PageData>(pageRecordKey(key));
    cacheLife(untilPublished);
    return published && resolvePage(key, published);
  } catch (error) {
    console.error(`Studio: could not read the published "${key}" page.`, error);
    cacheLife("minutes");
    return null;
  }
}

export async function getPublishedTheme(): Promise<Theme> {
  "use cache";
  cacheTag(themeRecordKey);
  try {
    const { published } = await readRecord<Theme>(themeRecordKey);
    cacheLife(untilPublished);
    return resolveTheme(published);
  } catch (error) {
    console.error("Studio: could not read the published theme.", error);
    cacheLife("minutes");
    return resolveTheme(null);
  }
}
