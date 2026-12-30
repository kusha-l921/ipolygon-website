"use client";

import { Fragment, type ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { usePrefersStill } from "@/hooks/usePrefersStill";
import { ArrowUp, Check, Heart, LoaderCircle, MessageCircle, Search } from "lucide-react";
import { useTicker } from "@/hooks/useTicker";
import type { FilmName, PictureName } from "@/lib/media";
import { AmbientVideo } from "@/components/ui/AmbientVideo";
import { EditorialImage } from "@/components/ui/EditorialImage";

/*
 * Every scene is composed on a stage of 30em by 25em, and the em follows the size of the frame, so a
 * scene always fits whole. In the line drawings, 10 units are 1em.
 */

const glass =
  "border border-cream/15 bg-navy-deep/75 text-cream shadow-[inset_0_1px_0_rgb(247_242_233/0.18),0_1.4em_2.6em_-1.2em_rgb(10_15_20/0.7)]";
const paper = "bg-card text-ink shadow-[0_1.6em_2.8em_-1.3em_rgb(10_15_20/0.65)]";

function Mark({ className = "" }: { className?: string }) {
  return (
    <span className={`grid shrink-0 place-items-center rounded-full bg-navy-deep ${className}`}>
      <Image src="/images/ipolygon-mark-white.webp" alt="" width={20} height={27} className="h-[54%] w-auto" />
    </span>
  );
}

function Logo({ tone, className = "" }: { tone: "white" | "black"; className?: string }) {
  return (
    <Image
      src={`/images/ipolygon-logo-${tone}.png`}
      alt="iPolygon"
      width={240}
      height={60}
      className={`w-auto ${className}`}
    />
  );
}

/** Line that draws itself, then carries a point of light along it. */
function Flow({
  d,
  delay = 0,
  bright = false,
  travel = true,
}: {
  d: string;
  delay?: number;
  bright?: boolean;
  travel?: boolean;
}) {
  const reduced = usePrefersStill();
  return (
    <>
      <motion.path
        d={d}
        fill="none"
        stroke={bright ? "var(--color-accent-soft)" : "var(--color-slate-light)"}
        strokeOpacity={bright ? 1 : 0.55}
        strokeWidth={bright ? 1.6 : 1}
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay, ease: "easeOut" }}
      />
      {travel && !reduced && (
        <circle r="2.4" fill={bright ? "var(--color-paper)" : "var(--color-slate-light)"}>
          <animateMotion dur="3.6s" begin={`${delay}s`} repeatCount="indefinite" path={d} />
        </circle>
      )}
    </>
  );
}

function Lines({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 300 250" aria-hidden className="absolute inset-0 size-full overflow-visible">
      {children}
    </svg>
  );
}

/* ---------- Homepage cards ---------- */

/** One calm card with three steps. Each step lights up when its turn comes. */
export function BuyerFlow({ title, steps }: { title: string; steps: string[] }) {
  const [ref, tick] = useTicker(steps.length);
  return (
    <div ref={ref} className={`absolute top-[3.5em] left-[3.5em] w-[23em] rounded-[1.6em] p-[1.3em] ${paper}`}>
      <div className="flex items-center gap-[0.8em] px-[0.3em] pb-[1.1em]">
        <Mark className="size-[2.7em]" />
        <p className="font-serif text-[1.5em]">{title}</p>
      </div>
      <ol className="space-y-[0.55em]">
        {steps.map((step, i) => {
          const done = i < tick;
          const now = i === tick;
          return (
            <li key={i} className="relative overflow-hidden rounded-[1em] bg-cream">
              <span
                aria-hidden
                className={`absolute inset-0 bg-navy-deep transition-opacity duration-500 ${now ? "" : "opacity-0"}`}
              />
              <span className="relative flex items-center gap-[0.9em] px-[1em] py-[0.95em]">
                <span
                  className={`grid size-[1.9em] shrink-0 place-items-center rounded-full transition-colors duration-500 ${
                    done ? "bg-accent text-paper" : now ? "text-accent-soft" : "border border-navy/30 font-serif"
                  }`}
                >
                  {done ? (
                    <Check aria-hidden className="size-[1.05em]" strokeWidth={3} />
                  ) : now ? (
                    <LoaderCircle aria-hidden className="size-[1.6em] animate-spin" strokeWidth={2.2} />
                  ) : (
                    i + 1
                  )}
                </span>
                <span
                  className={`text-[1.06em] font-medium transition-colors duration-500 ${now ? "text-cream" : "text-ink"}`}
                >
                  {step}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function Said({ mine = false, show, children }: { mine?: boolean; show: boolean; children: ReactNode }) {
  return (
    <motion.li
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 14 }}
      transition={{ duration: 0.4 }}
      className={`flex items-end gap-[0.5em] ${mine ? "flex-row-reverse" : ""}`}
    >
      {mine ? (
        <Mark className="size-[1.9em]" />
      ) : (
        <span className="size-[1.9em] shrink-0 rounded-full bg-linear-to-br from-sand to-slate-light ring-1 ring-paper/60" />
      )}
      <p
        className={`rounded-[1.1em] px-[1em] py-[0.65em] shadow-[0_0.8em_1.6em_-0.8em_rgb(10_15_20/0.55)] ${
          mine ? "rounded-br-[0.25em] bg-accent text-paper" : "rounded-bl-[0.25em] bg-cream text-ink"
        }`}
      >
        {children}
      </p>
    </motion.li>
  );
}

/** Text with its line breaks. */
const inLines = (text: string) =>
  text.split("\n").map((line, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {line}{" "}
    </Fragment>
  ));

/** One card: a finished post on the left, and the conversation it starts on the right. */
export function PostToTalk({
  photo,
  post,
  talk,
}: {
  photo: PictureName;
  post: string;
  /** The third line is the business answering. */
  talk: string[];
}) {
  const [ref, tick] = useTicker(8, 1300);
  return (
    <div
      ref={ref}
      className={`absolute top-[3.4em] left-[1.6em] flex h-[18.2em] w-[26.8em] gap-[1em] rounded-[1.6em] p-[0.9em] ${paper}`}
    >
      <div className="flex w-[10.4em] shrink-0 flex-col">
        <div className="relative flex-1 overflow-hidden rounded-[1em] text-cream">
          <EditorialImage name={photo} sizes="320px" />
          <div className="absolute inset-0 bg-linear-to-b from-shade/90 via-shade/55 via-40% to-shade/0 to-75%" />
          <p className="absolute top-[0.7em] left-[0.7em] font-serif text-[1.4em] leading-[1.12]">
            {inLines(post)}
          </p>
        </div>
        <div className="flex items-center gap-[0.6em] px-[0.2em] pt-[0.8em] pb-[0.1em]">
          <Heart aria-hidden className="size-[1.2em] fill-accent text-accent" />
          <MessageCircle aria-hidden className="size-[1.2em] text-slate" />
          <Logo tone="black" className="ml-auto h-[1.25em]" />
        </div>
      </div>
      <ul className="flex flex-1 flex-col justify-center gap-[0.8em]">
        {talk.map((line, i) => (
          <Said key={i} mine={i === 2} show={tick > i}>
            {line}
          </Said>
        ))}
      </ul>
    </div>
  );
}

/** A printed card and seal, standing in front of the studio film. */
export const BrandPieces = ({ line1, line2 }: { line1: string; line2: string }) => (
  <div className="absolute inset-0">
    <motion.div
      initial={{ rotate: 2, y: 16 }}
      whileInView={{ rotate: -2, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9 }}
      className={`absolute top-[5.6em] left-[5em] flex h-[13em] w-[20em] flex-col justify-between rounded-[0.9em] p-[1.7em] ${paper}`}
    >
      <p className="font-serif text-[2.3em] leading-[1.08] tracking-[-0.02em]">
        {line1} <br />
        <em className="text-accent">{line2}</em>
      </p>
      <Logo tone="black" className="h-[2em] self-start" />
    </motion.div>
    <div className="absolute top-[14.6em] left-[20.4em] grid size-[5.8em] rotate-12 place-items-center rounded-full bg-accent shadow-[0_1em_1.8em_-0.8em_rgb(35_49_64/0.7)]">
      <Image src="/images/ipolygon-mark-white.webp" alt="" width={40} height={54} className="h-[2.9em] w-auto" />
      <span className="absolute inset-[0.4em] rounded-full border border-paper/45" />
    </div>
  </div>
);

/* ---------- Service pages ---------- */

/** A search, with the business near the top of the answers. */
export const SearchResult = ({ ask, title, text }: { ask: string; title: string; text: string }) => (
  <div className="absolute inset-0 text-cream">
    <div
      className={`absolute inset-x-[2em] top-[2.2em] flex items-center gap-[0.8em] rounded-full px-[1.3em] py-[0.95em] ${paper}`}
    >
      <Search aria-hidden className="size-[1.3em] text-accent" />
      <span className="font-serif text-[1.3em]">{ask}</span>
    </div>
    <div className={`absolute inset-x-[3em] top-[8em] rounded-[1.2em] p-[1.4em] ${glass}`}>
      <p className="flex items-center justify-between font-serif text-[1.6em]">
        {title}
        <ArrowUp aria-hidden className="size-[1.1em] text-accent-soft" />
      </p>
      <p className="mt-[0.3em] text-cream/80">{text}</p>
    </div>
    {[0, 1].map((i) => (
      <div
        key={i}
        style={{ top: `${15.4 + i * 4}em`, insetInline: `${4.4 + i * 1.4}em`, opacity: 0.6 - i * 0.28 }}
        className="absolute flex h-[3.2em] items-center gap-[1em] rounded-[1em] border border-cream/25 bg-cream/8 px-[1.2em]"
      >
        <span className="h-[0.5em] w-[40%] rounded-full bg-cream/40" />
        <span className="h-[0.5em] w-[24%] rounded-full bg-cream/20" />
      </div>
    ))}
  </div>
);

type Outcome = { say: string; then: string };

/** One idea that goes two ways. */
export const SmallTest = ({ idea, good, bad }: { idea: string; good: Outcome; bad: Outcome }) => (
  <div className="absolute inset-0 translate-y-[1.6em] text-cream">
    <Lines>
      <Flow d="M150 66C150 112 76 92 76 138" bright />
      <Flow d="M150 66C150 112 224 92 224 138" />
    </Lines>
    <p className={`absolute top-[2.6em] left-[7em] w-[16em] rounded-full py-[0.95em] text-center ${paper}`}>
      <span className="font-serif text-[1.35em]">{idea}</span>
    </p>
    <div className={`absolute top-[13.8em] left-[1.2em] w-[13em] rounded-[1.2em] p-[1.3em] ${paper}`}>
      <p className="text-muted">{good.say}</p>
      <p className="mt-[0.2em] font-serif text-[1.55em] leading-tight text-accent">{good.then}</p>
    </div>
    <div className={`absolute top-[13.8em] right-[1.2em] w-[13em] rounded-[1.2em] p-[1.3em] ${glass}`}>
      <p className="text-cream/75">{bad.say}</p>
      <p className="mt-[0.2em] font-serif text-[1.55em] leading-tight">{bad.then}</p>
    </div>
  </div>
);

const heights = [12.6, 15.4, 9.8];

/** Three days of posts, side by side. */
export const WeekPlan = ({ title, days }: { title: string; days: { day: string; what: string; picture: PictureName }[] }) => (
  <div className="absolute inset-0 text-cream">
    <p className="absolute top-[1.4em] left-[1.6em] font-serif text-[1.6em]">{title}</p>
    <ol className="absolute inset-x-[1.4em] bottom-[1.4em] flex items-end gap-[0.9em]">
      {days.map(({ day, what, picture }, i) => (
        <li key={i} className="flex-1">
          <motion.div
            initial={{ y: 26 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.12 }}
            style={{ height: `${heights[i]}em` }}
            className={`relative overflow-hidden rounded-[1em] ${i === 1 ? paper : glass}`}
          >
            <div className="absolute inset-x-0 top-0 h-[46%] overflow-hidden">
              <EditorialImage name={picture} sizes="260px" />
            </div>
            <p className="absolute inset-x-[0.8em] bottom-[0.8em] font-serif text-[1.18em] leading-[1.15]">{what}</p>
          </motion.div>
          <p className="mt-[0.7em] text-center text-cream/85">{day}</p>
        </li>
      ))}
    </ol>
  </div>
);

/** A short conversation. The second and fourth lines are the business answering. */
export const FriendlyChat = ({ title, talk }: { title: string; talk: string[] }) => (
  <div className="absolute inset-0">
    <p className="absolute top-[1.6em] left-[1.6em] font-serif text-[1.6em] text-cream">{title}</p>
    <ul className="absolute inset-x-[1.6em] bottom-[2.4em] space-y-[0.95em] text-[1.06em]">
      {talk.map((line, i) => (
        <Said key={i} show mine={i % 2 === 1}>
          {line}
        </Said>
      ))}
    </ul>
  </div>
);

const fan = [
  { turn: -5, x: 0.1, y: 6 },
  { turn: 5, x: 19.5, y: 6 },
  { turn: 0, x: 9.8, y: 4 },
];

/** Three posts from the same business: left, right, and the one in front. */
export const PostFan = ({ posts }: { posts: { words: string; picture: PictureName }[] }) => (
  <div className="absolute inset-0">
    {posts.map((p, i) => (
      <motion.div
        key={i}
        initial={{ rotate: 0, y: 24 }}
        whileInView={{ rotate: fan[i].turn, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: i * 0.08 }}
        style={{ left: `${fan[i].x}em`, top: `${fan[i].y}em` }}
        className="absolute h-[16em] w-[10.4em] overflow-hidden rounded-[0.8em] shadow-[0_1.6em_2.6em_-1em_rgb(10_15_20/0.8)]"
      >
        <EditorialImage name={p.picture} sizes="320px" />
        <div className="absolute inset-0 bg-linear-to-b from-shade/80 via-shade/35 via-35% to-shade/0 to-65%" />
        <p className="absolute top-[0.7em] left-[0.7em] font-serif text-[1.7em] leading-[1.05] text-cream">{p.words}</p>
      </motion.div>
    ))}
  </div>
);

/** What fills a frame. The ready-made ones are in scenes.tsx. */
export type Scene = {
  film?: FilmName;
  picture?: PictureName;
  /** The backdrop is bright, so text on it is dark. */
  light?: boolean;
  art?: ReactNode;
  /** Short line in the corner, for scenes where the picture says the rest. */
  chip?: string;
};

/** Which part of a picture stays in view when the frame is narrower. */
const crops: Partial<Record<PictureName, string>> = { buyers: "object-[88%_50%]" };

export function Backdrop({ scene, paused }: { scene: Scene; paused?: boolean }) {
  const { film, picture, art, light } = scene;
  return (
    <>
      {film && <AmbientVideo name={film} paused={paused} />}
      {picture && <EditorialImage name={picture} sizes="(min-width: 1024px) 720px, 110vw" className={crops[picture]} />}
      {!light && (
        <div
          className={`absolute inset-0 ${picture && art ? "bg-navy-deep/60" : "bg-linear-to-b from-navy-deep/45 to-navy-deep/0 to-35%"}`}
        />
      )}
    </>
  );
}

/** The scene on its own, centred in its parent. */
export function ShowcasePanel({ scene: { art, chip } }: { scene: Scene }) {
  return (
    <div className="absolute inset-0 [container-type:size]">
      {chip && (
        <p className="absolute bottom-6 left-6 rounded-full bg-paper px-5 py-2.5 text-[15px] font-medium text-ink shadow-[0_1em_2em_-0.8em_rgb(10_15_20/0.7)]">
          {chip}
        </p>
      )}
      <div className="grid size-full place-items-center">
        <div className="relative h-[25em] w-[30em] text-[length:min(18px,3.2cqw,3.85cqh)] leading-[1.35]">{art}</div>
      </div>
    </div>
  );
}

export function Showcase({ scene }: { scene: Scene }) {
  return (
    <>
      <Backdrop scene={scene} />
      <ShowcasePanel scene={scene} />
    </>
  );
}
