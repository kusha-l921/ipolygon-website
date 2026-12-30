import { aboutViews } from "./about";
import { contactViews } from "./contact";
import { homeViews } from "./home";
import { designingViews, marketingViews } from "./service";
import { servicesViews } from "./services";
import { sharedViews, type Views } from "./shared";

/** For the studio only. A block without a view fails the type check here. */
export const allViews: Views = {
  ...sharedViews,
  ...homeViews,
  ...aboutViews,
  ...servicesViews,
  ...marketingViews,
  ...designingViews,
  ...contactViews,
};
