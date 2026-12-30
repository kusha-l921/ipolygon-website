import { connection } from "next/server";
import { defaultPages } from "@/lib/studio/pageData";
import { pageKeys } from "@/lib/studio/pages";
import { getPublishedPage, getPublishedTheme } from "@/lib/studio/published";
import { json } from "@/lib/studio/respond";

export async function GET() {
  await connection();
  const [theme, ...found] = await Promise.all([getPublishedTheme(), ...pageKeys.map(getPublishedPage)]);
  return json({ theme, pages: Object.fromEntries(pageKeys.map((key, i) => [key, found[i] ?? defaultPages[key]])) });
}
