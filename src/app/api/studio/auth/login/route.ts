import { authReady, isPasscode, refuseOtherSites, startSession } from "@/lib/studio/auth";
import { takeAttempt } from "@/lib/studio/rateLimit";
import { json, readBody } from "@/lib/studio/respond";

export async function POST(request: Request) {
  const foreign = refuseOtherSites(request);
  if (foreign) return foreign;
  if (!authReady()) {
    return json(
      { error: "Studio sign-in is not set up. Add STUDIO_ADMIN_PASSWORD and a STUDIO_SESSION_SECRET of 32 or more characters." },
      503,
    );
  }

  const attempt = await takeAttempt(request);
  if (!attempt.allowed) {
    return json({ error: "Too many tries. Please wait 15 minutes and try again." }, 429, {
      "Retry-After": String(attempt.retryAfter),
    });
  }

  const read = await readBody(request, 4 * 1024);
  if ("refusal" in read) return read.refusal;
  const passcode = (read.body as { passcode?: unknown } | null)?.passcode;
  if (typeof passcode !== "string" || !isPasscode(passcode)) {
    await new Promise((done) => setTimeout(done, 350));
    return json({ error: "That passcode is not right." }, 401);
  }

  await attempt.clear();
  await startSession();
  return json({ authenticated: true });
}
