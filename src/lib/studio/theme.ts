/** Every colour the studio can change, and the CSS variable in globals.css it drives. */
export const themeColors = {
  accent: { variable: "--color-accent", name: "Main colour", hint: "Buttons, links and highlights" },
  accentHover: { variable: "--color-accent-hover", name: "Main colour, pointed at", hint: "Buttons under the mouse" },
  accentBright: { variable: "--color-accent-bright", name: "Bright colour", hint: "Map dots and the growth line" },
  accentSoft: { variable: "--color-accent-soft", name: "Light colour", hint: "Highlights on dark areas" },
  accentWash: { variable: "--color-accent-wash", name: "Pale colour", hint: "Soft tints and small labels" },
  navyDeep: { variable: "--color-navy-deep", name: "Deep navy", hint: "Header, menu and dark buttons" },
  navy: { variable: "--color-navy", name: "Navy", hint: "The moving numbers section" },
  canvas: { variable: "--color-paper", name: "Page background", hint: "Main background" },
  canvasWarm: { variable: "--color-cream", name: "Warm background", hint: "Every other section" },
  card: { variable: "--color-card", name: "Cards", hint: "White panels" },
  text: { variable: "--color-ink", name: "Main text", hint: "Headings and paragraphs" },
  textSoft: { variable: "--color-muted", name: "Quiet text", hint: "Supporting lines" },
} as const;

export type ThemeColor = keyof typeof themeColors;
export type Theme = { colors: Record<ThemeColor, string>; round: number };

export const defaultTheme: Theme = {
  colors: {
    accent: "#0038e8",
    accentHover: "#0029b3",
    accentBright: "#0044ff",
    accentSoft: "#4c82ff",
    accentWash: "#ebf1ff",
    navyDeep: "#161f29",
    navy: "#233140",
    canvas: "#fffdf9",
    canvasWarm: "#f7f2e9",
    card: "#fffdf9",
    text: "#233140",
    textSoft: "#5b6875",
  },
  round: 1,
};

const preset = (name: string, colors: Partial<Theme["colors"]>, round = 1) => ({
  name,
  theme: { colors: { ...defaultTheme.colors, ...colors }, round } satisfies Theme,
});

export const presets = [
  preset("iPolygon Cobalt Default", {}),
  preset("Cobalt on White", { canvas: "#ffffff", canvasWarm: "#f5f7fa", card: "#ffffff" }),
  preset("Midnight Blue", {
    accent: "#1d4ed8",
    accentHover: "#163ba6",
    accentBright: "#2563eb",
    accentSoft: "#6b9bff",
    navyDeep: "#0e1726",
    navy: "#182338",
  }),
  preset("Forest", {
    accent: "#1f6b4a",
    accentHover: "#175239",
    accentBright: "#26865c",
    accentSoft: "#6fc79f",
    accentWash: "#e8f4ee",
    navyDeep: "#14231d",
    navy: "#1f352c",
    text: "#1f352c",
    textSoft: "#56685f",
  }),
];

export const roundRange = { min: 0, max: 1.5, step: 0.05 };
const isHex = (v: unknown): v is string => typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v);
const isRound = (v: unknown): v is number => typeof v === "number" && v >= roundRange.min && v <= roundRange.max;

/** A complete theme from anything saved. Missing or broken values become the default. */
export function resolveTheme(raw: unknown): Theme {
  const from = (raw ?? {}) as Partial<Theme>;
  const colors = Object.fromEntries(
    Object.entries(defaultTheme.colors).map(([key, value]) => {
      const saved = from.colors?.[key as ThemeColor];
      return [key, isHex(saved) ? saved.toLowerCase() : value];
    }),
  ) as Theme["colors"];
  return { colors, round: isRound(from.round) ? from.round : defaultTheme.round };
}

export function checkTheme(raw: unknown): { problems: string[]; keep: Theme } {
  const from = (raw && typeof raw === "object" ? raw : {}) as Partial<Theme>;
  const problems = Object.entries(themeColors)
    .filter(([key]) => !isHex(from.colors?.[key as ThemeColor]))
    .map(([, { name }]) => `${name}: use a colour like #0038e8.`);
  if (!isRound(from.round)) problems.push("Corners: choose a value on the slider.");
  return { problems, keep: resolveTheme(raw) };
}

/** The CSS variables for a theme. The default theme gives exactly the values in globals.css. */
export function themeVariables(theme: Theme): Record<`--${string}`, string> {
  const { colors, round } = theme;
  const own = (key: ThemeColor) => colors[key] !== defaultTheme.colors[key];
  return {
    ...Object.fromEntries(Object.entries(themeColors).map(([key, c]) => [c.variable, colors[key as ThemeColor]])),
    "--color-accent-line": own("accent")
      ? `color-mix(in srgb, ${colors.accent} 22%, transparent)`
      : "rgb(0 56 232 / 0.22)",
    "--color-shade": own("navyDeep") ? `color-mix(in srgb, ${colors.navyDeep} 80%, black)` : "#0f1722",
    "--round": String(round),
  };
}

function brightness(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Contrast between two colours, from 1 (the same) to 21 (black on white). */
export function contrast(a: string, b: string) {
  const [light, dark] = [brightness(a), brightness(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

/** Pairs that carry words on the site, and are therefore checked while colours are chosen. */
export function hardToRead({ colors: c }: Theme) {
  const pairs: [string, string, string, number][] = [
    ["Main text on the page background", c.text, c.canvas, 4.5],
    ["Main text on the warm background", c.text, c.canvasWarm, 4.5],
    ["Main text on cards", c.text, c.card, 4.5],
    ["Quiet text on the page background", c.textSoft, c.canvas, 4.5],
    ["Quiet text on the warm background", c.textSoft, c.canvasWarm, 4.5],
    ["Quiet text on cards", c.textSoft, c.card, 4.5],
    ["Button words on the main colour", c.canvasWarm, c.accent, 4.5],
    ["Button words on the pointed-at colour", c.canvasWarm, c.accentHover, 4.5],
    ["Main colour words on the page background", c.accent, c.canvas, 4.5],
    ["Light colour on deep navy", c.accentSoft, c.navyDeep, 3],
    ["Light words on deep navy", c.canvasWarm, c.navyDeep, 4.5],
    ["Light words on navy", c.canvasWarm, c.navy, 4.5],
  ];
  return pairs.filter(([, a, b, min]) => contrast(a, b) < min).map(([what]) => what);
}
