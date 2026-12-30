"use client";

import {
  hardToRead,
  presets,
  roundRange,
  themeColors,
  type Theme,
  type ThemeColor,
} from "@/lib/studio/theme";
import { useState } from "react";

/** A colour as a swatch and as text. The text may be half typed, so only a complete colour is passed on. */
function ColorInput({ id, value, onChange }: { id: ThemeColor; value: string; onChange: (value: string) => void }) {
  const [typed, setTyped] = useState<string | null>(null);
  const { name, hint } = themeColors[id];
  return (
    <div className="flex items-center gap-3">
      <input
        type="color"
        aria-label={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="size-9 shrink-0 cursor-pointer rounded-md border border-navy/25 bg-white p-0.5"
      />
      <div className="min-w-0 flex-1">
        <p className="text-[13px] font-semibold">{name}</p>
        <p className="truncate text-[12px] text-[#5b6875]">{hint}</p>
      </div>
      <input
        aria-label={`${name} code`}
        value={typed ?? value}
        maxLength={7}
        spellCheck={false}
        onChange={(e) => {
          setTyped(e.target.value);
          if (/^#[0-9a-f]{6}$/i.test(e.target.value)) onChange(e.target.value.toLowerCase());
        }}
        onBlur={() => setTyped(null)}
        className="w-20 rounded-md border border-navy/25 bg-white px-2 py-1.5 font-mono text-[12px]"
      />
    </div>
  );
}

export function ThemePanel({ theme, onChange }: { theme: Theme; onChange: (theme: Theme) => void }) {
  const warnings = hardToRead(theme);
  return (
    <aside className="w-[340px] shrink-0 space-y-8 overflow-y-auto border-r border-navy/15 bg-white p-5 text-[#233140]">
      <section>
        <h2 className="text-[15px] font-semibold">Ready-made looks</h2>
        <div className="mt-3 space-y-2">
          {presets.map((p) => {
            const active = JSON.stringify(p.theme) === JSON.stringify(theme);
            return (
              <button
                key={p.name}
                type="button"
                aria-pressed={active}
                onClick={() => onChange(p.theme)}
                className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-left text-[13px] font-medium ${
                  active ? "border-[#0038e8] bg-[#ebf1ff]" : "border-navy/20 hover:border-navy/60"
                }`}
              >
                {p.name}
                <span className="flex">
                  {(["accent", "accentSoft", "navyDeep", "canvasWarm"] as const).map((c) => (
                    <span
                      key={c}
                      style={{ background: p.theme.colors[c] }}
                      className="-ml-1.5 size-5 rounded-full border-2 border-white shadow-sm"
                    />
                  ))}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {warnings.length > 0 && (
        <section role="status" className="rounded-lg bg-[#fff4d6] p-4 text-[13px]">
          <h2 className="font-semibold">Hard to read</h2>
          <ul className="mt-1.5 list-disc space-y-1 pl-4">
            {warnings.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2 className="text-[15px] font-semibold">Colours</h2>
        <div className="mt-3 space-y-3.5">
          {(Object.keys(themeColors) as ThemeColor[]).map((id) => (
            <ColorInput
              key={id}
              id={id}
              value={theme.colors[id]}
              onChange={(value) => onChange({ ...theme, colors: { ...theme.colors, [id]: value } })}
            />
          ))}
        </div>
      </section>

      <section>
        <label className="text-[15px] font-semibold" htmlFor="round">
          Corners
        </label>
        <input
          id="round"
          type="range"
          {...roundRange}
          value={theme.round}
          onChange={(e) => onChange({ ...theme, round: Number(e.target.value) })}
          className="mt-3 w-full accent-[#0038e8]"
        />
        <p className="flex justify-between text-[12px] text-[#5b6875]">
          <span>Square</span>
          <span>{Math.round(theme.round * 100)}%</span>
          <span>Rounder</span>
        </p>
      </section>
    </aside>
  );
}
