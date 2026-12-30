import { PageHero } from "@/components/layout/PageHero";
import { ContactFormSection } from "@/components/pages/ContactFormSection";
import type { Views } from "./shared";

export const contactViews = { ContactHeroSection: PageHero, ContactFormSection } satisfies Partial<Views>;
