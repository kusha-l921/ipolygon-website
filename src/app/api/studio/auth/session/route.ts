import { isEditor } from "@/lib/studio/auth";
import { json } from "@/lib/studio/respond";

export async function GET() {
  return json({ authenticated: await isEditor() });
}
