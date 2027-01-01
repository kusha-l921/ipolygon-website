"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useEditMode } from "@/components/studio/EditMode";

export type StoryItem = { title: string; text: string; caption?: string; art: ReactNode; chip?: string };

const number = (i: number) => String(i + 1).padStart(2, "0");

const frame =
  "overflow-hidden round-24 border border-[#dce2ee] bg-white text-ink shadow-[0_24px_48px_-14px_rgba(15,23,42,0.14),0_10px_22px_-8px_rgba(0,56,232,0.10)]";

/** White drawing board: a faint grid of dots, and a blue horizon along the bottom. */
const Board = () => (
  <div aria-hidden className="absolute inset-0">
    <div className="absolute inset-0 bg-[radial-gradient(#d3dae6_1px,transparent_1.2px)] bg-size-[20px_20px] opacity-60" />
    <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-accent-wash to-white/0" />
    <div className="absolute inset-x-0 bottom-0 h-1.5 bg-accent" />
  </div>
);

/** A drawing of 30em by 25em, whose em follows the size of the frame, with a short line in the corner. */
const Panel = ({ art, chip }: Pick<StoryItem, "art" | "chip">) => (
  <div className="absolute inset-0 [container-type:size]">
    <div className="grid size-full place-items-center">
      <div className="relative h-[25em] w-[30em] text-[length:min(18px,3.2cqw,3.85cqh)]">{art}</div>
    </div>
    {chip && (
      <p className="absolute bottom-5 left-4 rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-white shadow-[0_10px_20px_-8px_rgba(15,23,42,0.5)] sm:bottom-6 sm:left-6 sm:px-5 sm:py-2.5 sm:text-[15px]">
        {chip}
      </p>
    )}
  </div>
);

/** In the studio: every step beside its own picture, with nothing pinned. */
function StillStory({ items }: { items: StoryItem[] }) {
  return (
    <ol className="space-y-10">
      {items.map((item, i) => (
        <li key={i} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className={`relative h-[360px] lg:col-span-5 ${frame}`}>
            <Board />
            <Panel {...item} />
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
 * The board behind them stays, and a panel never fades out fully, so the frame can never be empty.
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
          className={`relative h-[min(64vh,540px)] min-h-[420px] lg:sticky lg:top-28 ${frame}`}
        >
          <Board />
          <div className="absolute inset-x-0 top-0 flex items-center justify-between p-7 text-[15px] font-semibold">
            <span>{number(active)}</span>
            <span aria-hidden className="flex gap-1.5">
              {items.map((item, i) => (
                <span
                  key={i}
                  className={`h-1 w-7 rounded-full transition-colors duration-300 ${i === active ? "bg-accent" : "bg-ink/15"}`}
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
                <Panel {...current} />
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
            <div className={`relative mb-7 aspect-[10/9] lg:hidden ${frame}`}>
              <Board />
              <Panel {...item} />
            </div>
            <div className="relative lg:pl-9">
              <span aria-hidden className="absolute inset-y-0 left-0 hidden w-[3px] rounded-full bg-navy/12 lg:block">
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
