import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { json } from "./respond";

const COOKIE = "ipolygon_studio";
const WEEK = 7 * 24 * 60 * 60;

const sha256 = (value: string) => createHash("sha256").update(value).digest();
/** Hashed first, because the constant-time comparison needs two values of equal length. */
const same = (a: string, b: string) => timingSafeEqual(sha256(a), sha256(b));

function secret() {
  const value = process.env.STUDIO_SESSION_SECRET ?? "";
  return Buffer.byteLength(value) >= 32 ? value : null;
}

export const authReady = () => Boolean(process.env.STUDIO_ADMIN_PASSWORD && secret());
export const isPasscode = (given: string) => same(given, process.env.STUDIO_ADMIN_PASSWORD ?? "") && authReady();

const sign = (payload: string, key: string) => createHmac("sha256", key).update(payload).digest("base64url");

function isValid(token: string | undefined) {
  const key = secret();
  const [payload, signature, extra] = token?.split(".") ?? [];
  if (!key || !process.env.STUDIO_ADMIN_PASSWORD || !payload || !signature || extra !== undefined) return false;
  if (!same(signature, sign(payload, key))) return false;
  try {
    const { role, exp } = JSON.parse(Buffer.from(payload, "base64url").toString());
    return role === "editor" && typeof exp === "number" && exp > Date.now() / 1000;
  } catch {
    return false;
  }
}

const options = {
  httpOnly: true,
  sameSite: "lax",
  path: "/",
  secure: process.env.NODE_ENV === "production",
} as const;

export async function startSession() {
  const payload = Buffer.from(
    JSON.stringify({ role: "editor", exp: Math.floor(Date.now() / 1000) + WEEK }),
  ).toString("base64url");
  (await cookies()).set(COOKIE, `${payload}.${sign(payload, secret()!)}`, { ...options, maxAge: WEEK });
}

export async function endSession() {
  (await cookies()).set(COOKIE, "", { ...options, maxAge: 0 });
}

export async function isEditor() {
  return isValid((await cookies()).get(COOKIE)?.value);
}

/** Every protected route starts with this. It returns the refusal to send, or null when the editor may go on. */
export async function requireStudioAuth(): Promise<Response | null> {
  return (await isEditor()) ? null : json({ error: "Please sign in to the studio." }, 401);
}

/** Other websites can make a browser send requests here, but the browser always says where they came from. */
export function refuseOtherSites(request: Request): Response | null {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  let allowed = request.headers.get("sec-fetch-site") !== "cross-site";
  if (origin) {
    try {
      allowed &&= new URL(origin).host === host;
    } catch {
      allowed = false;
    }
  }
  return allowed ? null : json({ error: "This request came from another website." }, 403);
}
