import type { Metadata } from "next";
import { services } from "@/data/siteContent";
import { EditablePage } from "@/components/studio/EditablePage";
import { designingViews } from "@/components/studio/views/service";

const service = services.find((s) => s.id === "designing")!;

export const metadata: Metadata = { title: service.name, description: service.copy };

export default function DesigningPage() {
  return <EditablePage pageKey="services-designing" views={designingViews} />;
}
