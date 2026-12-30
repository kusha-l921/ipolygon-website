import { EditablePage } from "@/components/studio/EditablePage";
import { homeViews } from "@/components/studio/views/home";

export default function Home() {
  return <EditablePage pageKey="home" views={homeViews} />;
}
