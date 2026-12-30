import type { sceneShapes } from "@/lib/studio/blocks";
import type { PropsOf } from "@/lib/studio/schema";
import {
  BrandPieces,
  BuyerFlow,
  FriendlyChat,
  PostFan,
  PostToTalk,
  SearchResult,
  SmallTest,
  WeekPlan,
  type Scene,
} from "./Showcase";

type Words<K extends keyof typeof sceneShapes> = PropsOf<ReturnType<(typeof sceneShapes)[K]>>;

/** Each kind of scene, from the words and pictures an editor can change. */
export const scenes = {
  photo: (p: Words<"photo">): Scene => p,
  flow: (p: Words<"flow">): Scene => ({
    film: p.film,
    art: <BuyerFlow title={p.title} steps={[p.step1, p.step2, p.step3]} />,
  }),
  post: (p: Words<"post">): Scene => ({
    film: p.film,
    art: <PostToTalk photo={p.photo} post={p.post} talk={[p.say1, p.say2, p.reply, p.say3]} />,
  }),
  brand: (p: Words<"brand">): Scene => ({
    film: p.film,
    light: true,
    art: <BrandPieces line1={p.line1} line2={p.line2} />,
  }),
  search: (p: Words<"search">): Scene => ({
    picture: p.picture,
    art: <SearchResult ask={p.ask} title={p.title} text={p.text} />,
  }),
  test: (p: Words<"test">): Scene => ({
    picture: p.picture,
    art: (
      <SmallTest idea={p.idea} good={{ say: p.good, then: p.goodThen }} bad={{ say: p.bad, then: p.badThen }} />
    ),
  }),
  week: (p: Words<"week">): Scene => ({
    picture: p.picture,
    art: <WeekPlan title={p.title} days={[p.day1, p.day2, p.day3]} />,
  }),
  chat: (p: Words<"chat">): Scene => ({
    picture: p.picture,
    art: <FriendlyChat title={p.title} talk={[p.ask, p.reply, p.thanks, p.bye]} />,
  }),
  fan: (p: Words<"fan">): Scene => ({
    picture: p.picture,
    art: <PostFan posts={[p.left, p.right, p.front]} />,
  }),
};
