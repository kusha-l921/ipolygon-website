import type { Metadata } from "next";
import { EditablePage } from "@/components/studio/EditablePage";
import { aboutViews } from "@/components/studio/views/about";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "iPolygon is a digital marketing team in Mumbai that keeps marketing simple and focused on real customers.",
};

export default function AboutPage() {
  return <EditablePage pageKey="about" views={aboutViews} />;
}
