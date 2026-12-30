// The "/rsc" entry holds only the renderer. The plain entry would bring the whole editor to visitors.
import type { Config } from "@puckeditor/core";
import { Render } from "@puckeditor/core/rsc";
import { defaultPages, type PageData } from "@/lib/studio/pageData";
import type { PageKey } from "@/lib/studio/pages";
import { getPublishedPage } from "@/lib/studio/published";
import { PageBoundary } from "./PageBoundary";
import { renderersOf } from "./renderers";
import { sharedViews, type Views } from "./views/shared";

/** Tells the header which colour to use at the top, when a page opens with something other than a picture. */
function TopTone({ data }: { data: PageData }) {
  const { type, props } = data.content[0];
  if (type.endsWith("HeroSection")) return null; // These say it themselves.
  const dark = type === "CircularRevolutionSection" || type === "AboutStatsSection" || props.background === "navy";
  return <span hidden data-page-top={dark ? "dark" : "light"} />;
}

const Sections = ({ data, config }: { data: PageData; config: Config }) => (
  <>
    <TopTone data={data} />
    <Render config={config} data={data} />
  </>
);

/** A public page: its published version, or its built-in design until something is published. `views` draw its own sections. */
export async function EditablePage({ pageKey, views }: { pageKey: PageKey; views: Partial<Views> }) {
  const config: Config = { components: renderersOf({ ...sharedViews, ...views }) };
  const published = await getPublishedPage(pageKey);
  const builtIn = <Sections data={defaultPages[pageKey]} config={config} />;
  if (!published) return builtIn;
  return (
    <PageBoundary fallback={builtIn}>
      <Sections data={published} config={config} />
    </PageBoundary>
  );
}
