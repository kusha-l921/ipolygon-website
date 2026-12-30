import "server-only";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { Redis } from "@upstash/redis";

/** One saved thing: a page or the theme. `published: null` means the site shows its built-in design. */
export type StudioRecord<T> = {
  draft: T | null;
  published: T | null;
  previousPublished: T | null;
  updatedAt: string | null;
  publishedAt: string | null;
};

export const emptyRecord = <T>(): StudioRecord<T> => ({
  draft: null,
  published: null,
  previousPublished: null,
  updatedAt: null,
  publishedAt: null,
});

export class StorageMissingError extends Error {
  constructor() {
    super("Studio storage not configured: connect Upstash Redis in Vercel Storage");
  }
}

type Store = {
  read: <T>(key: string) => Promise<StudioRecord<T> | null>;
  write: <T>(key: string, record: StudioRecord<T>) => Promise<void>;
};

let client: Redis | null | undefined;

/** The Redis connection, or null when none is set up. */
export function redis() {
  if (client !== undefined) return client;
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  client = url && token ? new Redis({ url, token, enableTelemetry: false }) : null;
  return client;
}

const redisStore = (db: Redis): Store => ({
  read: (key) => db.get(key),
  write: async (key, record) => {
    await db.set(key, record);
  },
});

const dir = path.join(/* turbopackIgnore: true */ process.cwd(), "data");
const file = path.join(dir, "studio-store.json");

async function readFileStore(): Promise<Record<string, StudioRecord<unknown>>> {
  try {
    return JSON.parse(await patiently(() => readFile(file, "utf8")));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return {};
    throw error;
  }
}

/** Writes wait for each other, so two quick saves cannot overwrite one another's work. */
let queue: Promise<unknown> = Promise.resolve();

/** Windows refuses for a moment while OneDrive or a virus scanner has the file open, so it is tried again. */
async function patiently<T>(work: () => Promise<T>, tries = 12): Promise<T> {
  try {
    return await work();
  } catch (error) {
    const busy = ["EPERM", "EBUSY", "EACCES"].includes((error as NodeJS.ErrnoException).code ?? "");
    if (!busy || tries <= 1) throw error;
    await new Promise((wait) => setTimeout(wait, 150));
    return patiently(work, tries - 1);
  }
}

/** For working on this computer only. */
const fileStore: Store = {
  read: async <T>(key: string) => ((await readFileStore())[key] as StudioRecord<T> | undefined) ?? null,
  write: (key, record) => {
    const job = queue.then(async () => {
      const all = await readFileStore();
      all[key] = record;
      await mkdir(dir, { recursive: true });
      // Written beside the file first, so a crash halfway never leaves a broken file.
      await writeFile(`${file}.tmp`, JSON.stringify(all, null, 2));
      await patiently(() => rename(`${file}.tmp`, file));
    });
    queue = job.catch(() => {});
    return job;
  },
};

function store(): Store | null {
  const db = redis();
  if (db) return redisStore(db);
  return process.env.NODE_ENV === "production" ? null : fileStore;
}

/** Without storage in production there is nothing saved, so pages show their built-in design. */
export async function readRecord<T>(key: string): Promise<StudioRecord<T>> {
  const saved: unknown = (await store()?.read<T>(key)) ?? {};
  // Stopping here keeps a damaged record from being saved over.
  if (typeof saved !== "object" || Array.isArray(saved)) throw new Error(`The saved "${key}" record is not readable.`);
  return { ...emptyRecord<T>(), ...saved };
}

export async function writeRecord<T>(key: string, record: StudioRecord<T>) {
  const target = store();
  if (!target) throw new StorageMissingError();
  await target.write(key, record);
}

export const storageReady = () => store() !== null;
