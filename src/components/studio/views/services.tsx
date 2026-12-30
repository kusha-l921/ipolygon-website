import { PageHero } from "@/components/layout/PageHero";
import { ServicesListSection } from "@/components/pages/ServicesListSection";
import type { Views } from "./shared";

export const servicesViews = { ServicesHeroSection: PageHero, ServicesListSection } satisfies Partial<Views>;
