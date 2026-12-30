"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { StoryItem } from "@/data/siteContent";
import { Backdrop, isLight, Showcase, ShowcasePanel } from "@/components/visuals/Showcase";

const number = (i: number) => String(i + 1).padStart(2, "0");

/**
 * Pinned frame that changes as each point scrolls past. On phones, each point carries its own frame.
 * All backdrops stay loaded and a panel never fades out fully, so the frame can never be empty.
 */
export function ScrollStory({ items }: { items: StoryItem[] }) {
  const [active, setActive] = useState(0);
  const current = items[active];

  return (
    <div className="grid items-start gap-12 lg:grid-cols-12">
      <div className="hidden h-full lg:col-span-6 lg:block">
        <div
          data-story-frame
          className="relative h-[min(64vh,540px)] min-h-[420px] overflow-hidden rounded-[28px] bg-navy-deep text-cream lg:sticky lg:top-28"
        >
          {items.map((item, i) => (
            <div
              key={item.title}
              className={`absolute inset-0 transition-opacity duration-500 ${i === active ? "" : "opacity-0"}`}
            >
              <Backdrop name={item.visual} paused={i !== active} />
            </div>
          ))}
          <div
            className={`absolute inset-x-0 top-0 flex items-center justify-between p-7 text-[15px] font-medium transition-colors duration-500 ${isLight(current.visual) ? "text-ink" : ""}`}
          >
            <span
              className={`-mx-3 -my-1 rounded-full px-3 py-1 transition-colors duration-500 ${isLight(current.visual) ? "bg-cream" : ""}`}
            >
              {number(active)}
            </span>
            <span aria-hidden className="flex gap-1.5">
              {items.map((item, i) => (
                <span
                  key={item.title}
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
                <ShowcasePanel name={current.visual} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
      <ol className="space-y-16 lg:col-span-6 lg:space-y-0">
        {items.map((item, i) => (
          <motion.li
            key={item.title}
            onViewportEnter={() => setActive(i)}
            viewport={{ margin: "-45% 0px -55% 0px" }}
            className="flex flex-col justify-center lg:min-h-[min(56vh,460px)]"
          >
            <div className="relative mb-7 aspect-[10/9] overflow-hidden rounded-[28px] lg:hidden">
              <Showcase name={item.visual} />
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
