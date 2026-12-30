import type { Metadata } from "next";
import { services } from "@/data/siteContent";
import { EditablePage } from "@/components/studio/EditablePage";
import { marketingViews } from "@/components/studio/views/service";

const service = services.find((s) => s.id === "marketing")!;

export const metadata: Metadata = { title: service.name, description: service.copy };

export default function MarketingPage() {
  return <EditablePage pageKey="services-marketing" views={marketingViews} />;
}
