import { films, pictures, type FilmName, type PictureName } from "@/lib/media";

/*
 * One description per block. It gives the editor its fields, the page its default words, and the server
 * its checks, so the three can never disagree.
 */
export type Prop =
  /** `optional` text may be left empty. Any other empty text shows its default. */
  | { kind: "text"; label: string; max: number; initial: string; long?: boolean; optional?: boolean; format?: TextFormat }
  | { kind: "link"; label: string; initial: string }
  | { kind: "picture"; label: string; initial: PictureName }
  | { kind: "film"; label: string; initial: FilmName }
  | { kind: "choice"; label: string; options: Record<string, string>; initial: string }
  | { kind: "group"; label: string; of: Shape }
  | { kind: "list"; label: string; of: Shape; min: number; max: number; initial: Record<string, unknown>[] };
/** Text that ends up in a mail or phone link, so it has to work there. */
export type TextFormat = "email" | "phone";
export type Shape = Record<string, Prop>;

export type PropsOf<S extends Shape> = {
  -readonly [K in keyof S]: S[K] extends { kind: "picture" }
    ? PictureName
    : S[K] extends { kind: "film" }
      ? FilmName
      : S[K] extends { kind: "choice"; options: infer O }
        ? keyof O & string
        : S[K] extends { kind: "group"; of: infer G extends Shape }
          ? PropsOf<G>
          : S[K] extends { kind: "list"; of: infer G extends Shape }
            ? PropsOf<G>[]
            : string;
};

export const text = (label: string, initial: string, max = 120) => ({ kind: "text", label, initial, max }) as const;
export const longText = (label: string, initial: string, max = 600) =>
  ({ kind: "text", label, initial, max, long: true }) as const;
export const maybeText = (label: string, initial: string, max = 120) =>
  ({ kind: "text", label, initial, max, optional: true }) as const;
export const email = (label: string, initial: string) => ({ ...text(label, initial, 80), format: "email" }) as const;
export const phone = (label: string, initial: string) => ({ ...text(label, initial, 24), format: "phone" }) as const;
export const link = (label: string, initial: string) => ({ kind: "link", label, initial }) as const;
export const picture = (label: string, initial: PictureName) => ({ kind: "picture", label, initial }) as const;
export const film = (label: string, initial: FilmName) => ({ kind: "film", label, initial }) as const;
export const choice = <const O extends Record<string, string>>(label: string, options: O, initial: keyof O & string) =>
  ({ kind: "choice", label, options, initial }) as const;
export const group = <const S extends Shape>(label: string, of: S) => ({ kind: "group", label, of }) as const;
export const list = <const S extends Shape>(
  label: string,
  of: S,
  initial: NoInfer<Partial<PropsOf<S>>[]>,
  [min, max]: [number, number],
) => ({ kind: "list", label, of, initial, min, max }) as const;

const formats: Record<TextFormat, { test: RegExp; help: string }> = {
  email: { test: /^[\w.+-]+@[\w-]+(\.[\w-]+)+$/, help: "use a full email address, like name@example.com." },
  phone: { test: /^\+?[\d\s().-]{7,24}$/, help: "use a phone number, like +91 98765 43210." },
};

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

/** Links go to a place on this site ("/contact", "#services") or to a full http(s) address, and nowhere else. */
export function isSafeLink(value: string) {
  // Browsers drop control characters and read "\" as "/", so "/\evil.com" would leave the site.
  if (/[\u0000-\u0020\u007f\\]/.test(value)) return false;
  if (value.startsWith("#")) return true;
  if (value.startsWith("/")) return !value.startsWith("//");
  if (!/^https?:\/\//i.test(value)) return false;
  try {
    const url = new URL(value);
    return Boolean(url.hostname) && !url.username && !url.password;
  } catch {
    return false;
  }
}

function resolveOne(prop: Prop, raw: unknown): unknown {
  switch (prop.kind) {
    case "text": {
      if (typeof raw !== "string") return prop.initial;
      const value = raw.trim().slice(0, prop.max);
      if (prop.format && !formats[prop.format].test.test(value)) return prop.initial;
      return value || (prop.optional ? "" : prop.initial);
    }
    case "link": {
      const value = typeof raw === "string" ? raw.trim() : "";
      return isSafeLink(value) ? value : prop.initial;
    }
    case "picture":
      return typeof raw === "string" && Object.hasOwn(pictures, raw) ? raw : prop.initial;
    case "film":
      return typeof raw === "string" && Object.hasOwn(films, raw) ? raw : prop.initial;
    case "choice":
      return typeof raw === "string" && Object.hasOwn(prop.options, raw) ? raw : prop.initial;
    case "group":
      return resolve(prop.of, raw);
    case "list": {
      const items = Array.isArray(raw) && raw.length >= prop.min ? raw.slice(0, prop.max) : prop.initial;
      return items.map((item) => resolve(prop.of, item));
    }
  }
}

/** Complete, safe props from anything: a missing, empty or broken value becomes its default. */
export function resolve<S extends Shape>(shape: S, raw?: unknown): PropsOf<S> {
  const from = isObject(raw) ? raw : {};
  return Object.fromEntries(Object.entries(shape).map(([key, prop]) => [key, resolveOne(prop, from[key])])) as PropsOf<S>;
}

/**
 * What is wrong with a value, in words an editor understands. `keep` receives only the known, checked values.
 * Empty text is fine: it means "use the default".
 */
export function check(shape: Shape, raw: unknown, where: string): { problems: string[]; keep: Record<string, unknown> } {
  const problems: string[] = [];
  const keep: Record<string, unknown> = {};
  if (!isObject(raw)) return { problems: [`${where}: the content is not readable.`], keep };

  for (const [key, prop] of Object.entries(shape)) {
    const value = raw[key];
    if (value === undefined || value === null) continue;
    const name = `${where} › ${prop.label}`;

    if (prop.kind === "group" || prop.kind === "list") {
      const items = prop.kind === "group" ? [value] : value;
      if (!Array.isArray(items)) {
        problems.push(`${name}: the content is not readable.`);
        continue;
      }
      if (prop.kind === "list" && (items.length < prop.min || items.length > prop.max)) {
        problems.push(`${name}: keep between ${prop.min} and ${prop.max} items.`);
        continue;
      }
      const checked = items.map((item, i) => check(prop.of, item, prop.kind === "list" ? `${name} ${i + 1}` : name));
      checked.forEach((c) => problems.push(...c.problems));
      keep[key] = prop.kind === "group" ? checked[0].keep : checked.map((c) => c.keep);
      continue;
    }

    if (typeof value !== "string") {
      problems.push(`${name}: the content is not readable.`);
      continue;
    }
    if (prop.kind === "text" && value.length > prop.max) problems.push(`${name}: use ${prop.max} characters or fewer.`);
    else if (prop.kind === "text" && prop.format && value.trim() && !formats[prop.format].test.test(value.trim()))
      problems.push(`${name}: ${formats[prop.format].help}`);
    else if (prop.kind === "link" && value.trim() && !isSafeLink(value.trim()))
      problems.push(`${name}: use a page like /contact, a section like #services, or a full https:// address.`);
    else if (prop.kind === "picture" && !Object.hasOwn(pictures, value)) problems.push(`${name}: choose a picture from the list.`);
    else if (prop.kind === "film" && !Object.hasOwn(films, value)) problems.push(`${name}: choose a film from the list.`);
    else if (prop.kind === "choice" && !Object.hasOwn(prop.options, value)) problems.push(`${name}: choose an option from the list.`);
    else keep[key] = value;
  }
  return { problems, keep };
}
