import "server-only";
import { createHash } from "node:crypto";
import { redis } from "./storage";

const LIMIT = 10;
const WINDOW = 15 * 60;

/** Used without Redis. On this computer there is one server, so its memory is enough. */
const memory = new Map<string, { count: number; until: number }>();

function countInMemory(key: string) {
  const now = Date.now();
  for (const [k, v] of memory) if (v.until <= now) memory.delete(k);
  const entry = memory.get(key) ?? { count: 0, until: now + WINDOW * 1000 };
  entry.count += 1;
  memory.set(key, entry);
  return entry.count;
}

async function count(key: string) {
  const db = redis();
  if (!db) return countInMemory(key);
  try {
    const [, total] = await db.multi().set(key, 0, { ex: WINDOW, nx: true }).incr(key).exec<[unknown, number]>();
    return total;
  } catch (error) {
    console.error("Studio: could not count sign-in attempts in Redis, so this server is counting them.", error);
    return countInMemory(key);
  }
}

/** Vercel sets these headers itself, so a visitor cannot choose their own address there. */
function visitorKey(request: Request) {
  const ip =
    request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  return `studio:attempts:${createHash("sha256").update(ip).digest("hex").slice(0, 32)}`;
}

/**
 * Counts this attempt before the passcode is looked at, so many at once cannot slip through.
 * A correct passcode clears the count, which leaves only the failures counted.
 */
export async function takeAttempt(request: Request) {
  const key = visitorKey(request);
  return {
    allowed: (await count(key)) <= LIMIT,
    retryAfter: WINDOW,
    clear: async () => {
      memory.delete(key);
      await redis()?.del(key).catch(() => {});
    },
  };
}
