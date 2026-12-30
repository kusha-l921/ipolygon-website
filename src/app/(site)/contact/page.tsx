import type { Metadata } from "next";
import { closing } from "@/data/siteContent";
import { EditablePage } from "@/components/studio/EditablePage";
import { contactViews } from "@/components/studio/views/contact";

export const metadata: Metadata = { title: "Contact Us", description: closing.sub };

export default function ContactPage() {
  return <EditablePage pageKey="contact" views={contactViews} />;
}
