import type { Metadata } from "next";
import { servicesIntro } from "@/data/siteContent";
import { EditablePage } from "@/components/studio/EditablePage";
import { servicesViews } from "@/components/studio/views/services";

export const metadata: Metadata = { title: "Services", description: servicesIntro.sub };

export default function ServicesPage() {
  return <EditablePage pageKey="services" views={servicesViews} />;
}
