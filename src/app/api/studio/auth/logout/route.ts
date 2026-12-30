import { endSession, refuseOtherSites } from "@/lib/studio/auth";
import { json } from "@/lib/studio/respond";

export async function POST(request: Request) {
  const foreign = refuseOtherSites(request);
  if (foreign) return foreign;
  await endSession();
  return json({ authenticated: false });
}
