import type { ComponentType } from "react";
import { blocks, type BlockName } from "@/lib/studio/blocks";
import { resolve } from "@/lib/studio/schema";
import { EditFrame } from "./EditMode";
import type { Views } from "./views/shared";

type Rendered = Record<string, unknown> & { puck: { isEditing: boolean } };

/** Empty or broken values become their defaults here, so the studio shows exactly what visitors will see. */
function render(name: BlockName, View: ComponentType<object>) {
  return function Block({ puck, ...props }: Rendered) {
    const section = <View {...resolve(blocks[name].props, props)} />;
    return puck.isEditing ? <EditFrame>{section}</EditFrame> : section;
  };
}

/** Turns views into what Puck draws with, on the public site and in the studio alike. */
export const renderersOf = <V extends Partial<Views>>(views: V) =>
  Object.fromEntries(
    Object.entries(views).map(([name, view]) => [
      name,
      { render: render(name as BlockName, view as ComponentType<object>) },
    ]),
  ) as Record<keyof V, { render: ReturnType<typeof render> }>;
