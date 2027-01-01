import type { Metadata } from "next";
import { EditablePage } from "@/components/studio/EditablePage";
import { servicesViews } from "@/components/studio/views/services";

export const metadata: Metadata = { title: "Services", description: "Ten Go-To-Market services in four connected pillars: visibility, growth, studio and intelligence." };

export default function ServicesPage() {
  return <EditablePage pageKey="services" views={servicesViews} />;
}
