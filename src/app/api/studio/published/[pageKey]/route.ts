import { connection } from "next/server";
import { defaultPages } from "@/lib/studio/pageData";
import { isPageKey } from "@/lib/studio/pages";
import { getPublishedPage } from "@/lib/studio/published";
import { json } from "@/lib/studio/respond";

export async function GET(_request: Request, { params }: { params: Promise<{ pageKey: string }> }) {
  await connection();
  const { pageKey } = await params;
  if (!isPageKey(pageKey)) return json({ error: "There is no such page." }, 404);
  return json({ data: (await getPublishedPage(pageKey)) ?? defaultPages[pageKey] });
}
