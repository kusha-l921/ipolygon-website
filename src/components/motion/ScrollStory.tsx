"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useEditMode } from "@/components/studio/EditMode";
import { Backdrop, Showcase, ShowcasePanel, type Scene } from "@/components/visuals/Showcase";

export type StoryItem = { title: string; text: string; caption?: string; scene: Scene };

const number = (i: number) => String(i + 1).padStart(2, "0");

/** In the studio: every step beside its own picture, with nothing pinned. */
function StillStory({ items }: { items: StoryItem[] }) {
  return (
    <ol className="space-y-10">
      {items.map((item, i) => (
        <li key={i} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="relative h-[320px] overflow-hidden round-28 bg-navy-deep text-cream lg:col-span-5">
            <Showcase scene={item.scene} />
          </div>
          <div className="lg:col-span-7">
            <p className="font-semibold text-accent">
              {number(i)}
              {item.caption && <span className="ml-3">{item.caption}</span>}
            </p>
            <h3 className="display mt-3 text-[34px]">{item.title}</h3>
            <p className="mt-4 max-w-[44ch] text-[18px] leading-relaxed text-muted">{item.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/**
 * Pinned frame that changes as each point scrolls past. On phones, each point carries its own frame.
 * All backdrops stay loaded and a panel never fades out fully, so the frame can never be empty.
 */
export function ScrollStory({ items }: { items: StoryItem[] }) {
  const [active, setActive] = useState(0);
  // The list can become shorter after a new version is published.
  const current = items[active] ?? items[0];
  if (useEditMode()) return <StillStory items={items} />;

  return (
    <div className="grid items-start gap-12 lg:grid-cols-12">
      <div className="hidden h-full lg:col-span-6 lg:block">
        <div
          data-story-frame
          className="relative h-[min(64vh,540px)] min-h-[420px] overflow-hidden round-28 bg-navy-deep text-cream lg:sticky lg:top-28"
        >
          {items.map((item, i) => (
            <div
              key={i}
              className={`absolute inset-0 transition-opacity duration-500 ${i === active ? "" : "opacity-0"}`}
            >
              <Backdrop scene={item.scene} paused={i !== active} />
            </div>
          ))}
          <div
            className={`absolute inset-x-0 top-0 flex items-center justify-between p-7 text-[15px] font-medium transition-colors duration-500 ${current.scene.light ? "text-ink" : ""}`}
          >
            <span
              className={`-mx-3 -my-1 rounded-full px-3 py-1 transition-colors duration-500 ${current.scene.light ? "bg-cream" : ""}`}
            >
              {number(active)}
            </span>
            <span aria-hidden className="flex gap-1.5">
              {items.map((item, i) => (
                <span
                  key={i}
                  className={`h-1 w-7 rounded-full transition-colors duration-300 ${i === active ? "bg-current" : "bg-current/30"}`}
                />
              ))}
            </span>
          </div>
          <div className="absolute inset-0">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                data-story-panel
                initial={{ opacity: 0.4, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0.4, y: -16 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <ShowcasePanel scene={current.scene} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
      <ol className="space-y-16 lg:col-span-6 lg:space-y-0">
        {items.map((item, i) => (
          <motion.li
            key={i}
            onViewportEnter={() => setActive(i)}
            viewport={{ margin: "-45% 0px -55% 0px" }}
            className="flex flex-col justify-center lg:min-h-[min(56vh,460px)]"
          >
            <div className="relative mb-7 aspect-[10/9] overflow-hidden round-28 lg:hidden">
              <Showcase scene={item.scene} />
            </div>
            <div className="relative lg:pl-9">
              <span aria-hidden className="absolute inset-y-0 left-0 hidden w-[3px] rounded-full bg-line lg:block">
                <span
                  className={`block size-full origin-top rounded-full bg-accent transition-transform duration-500 ${i === active ? "" : "scale-y-0"}`}
                />
              </span>
              <div className={`transition-opacity duration-500 ${i === active ? "" : "lg:opacity-40"}`}>
                <p className="font-semibold text-accent">
                  {number(i)}
                  {item.caption && <span className="ml-3">{item.caption}</span>}
                </p>
                <h3 className="display mt-3 text-[34px] sm:text-[44px]">{item.title}</h3>
                <p className="mt-4 max-w-[44ch] text-[18px] leading-relaxed text-muted">{item.text}</p>
              </div>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
