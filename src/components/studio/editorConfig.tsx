"use client";

import type { ReactNode } from "react";
import type { Config } from "@puckeditor/core";
import { blocks, genericBlocks, pageBlocks, requiredBlock } from "@/lib/studio/blocks";
import type { PageKey } from "@/lib/studio/pages";
import { resolve } from "@/lib/studio/schema";
import { ThemeRoot } from "./draftTheme";
import { toFields } from "./fields";
import { renderersOf } from "./renderers";
import { allViews } from "./views/all";

const renderers = renderersOf(allViews);

/** The editor for one page: its own sections and the blocks that fit anywhere, and nothing from other pages. */
export function getPuckConfig(key: PageKey): Config {
  const own = pageBlocks[key];
  return {
    components: Object.fromEntries(
      [...own, ...genericBlocks].map((name) => [
        name,
        {
          label: blocks[name].label,
          fields: toFields(blocks[name].props),
          defaultProps: resolve(blocks[name].props),
          render: renderers[name].render,
          // Already on the page, and it stays there.
          permissions: name === requiredBlock[key] ? { delete: false, duplicate: false, insert: false } : undefined,
        },
      ]),
    ),
    categories: {
      any: { title: "Blocks for any page", components: genericBlocks },
      own: { title: "Sections of this page", components: own.filter((name) => name !== requiredBlock[key]) },
      // Whatever is in neither list, such as the contact form, cannot be added a second time.
      other: { visible: false },
    },
    root: { fields: {}, render: ({ children }: { children?: ReactNode }) => <ThemeRoot>{children}</ThemeRoot> },
  };
}
