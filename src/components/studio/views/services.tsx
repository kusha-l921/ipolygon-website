import { ServicesHeroSection } from "@/components/pages/ServicesHeroSection";
import { ServicesListSection } from "@/components/pages/ServicesListSection";
import type { Views } from "./shared";

export const servicesViews = { ServicesHeroSection, ServicesListSection } satisfies Partial<Views>;
