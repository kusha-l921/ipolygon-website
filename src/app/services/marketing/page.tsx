import type { Metadata } from "next";
import { getService, ServicePage } from "@/components/layout/ServicePage";

const service = getService("marketing");

export const metadata: Metadata = { title: service.name, description: service.copy };

export default function Page() {
  return <ServicePage id="marketing" also="social-media" />;
}
