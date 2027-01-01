import type { Metadata } from "next";
import { EditablePage } from "@/components/studio/EditablePage";
import { aboutViews } from "@/components/studio/views/about";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "iPolygon is a Go-To-Market team in Mumbai. Since 2017, one senior team for visibility, growth, studio and AI.",
};

export default function AboutPage() {
  return <EditablePage pageKey="about" views={aboutViews} />;
}
