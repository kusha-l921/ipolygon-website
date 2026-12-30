"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { FieldLabel, type Field } from "@puckeditor/core";
import { films, pictureAlts, pictures, type FilmName, type PictureName } from "@/lib/media";
import { pages } from "@/lib/studio/pages";
import { isSafeLink, resolve, type Prop, type Shape } from "@/lib/studio/schema";

const words = (key: string) => key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());
const photoOptions = (Object.keys(pictures) as PictureName[]).map((key) => ({
  key,
  src: pictures[key],
  name: pictureAlts[key] ?? words(key),
}));
const filmOptions = (Object.keys(films) as FilmName[]).map((key) => ({
  key,
  src: films[key].poster,
  name: `${words(key)} film`,
}));

type Input = { value: string; onChange: (value: string) => void; label: string };

/** Every file in public/media that the site knows, as small pictures. Nobody has to type a path. */
function MediaPicker({ value, onChange, label, options }: Input & { options: typeof photoOptions | typeof filmOptions }) {
  const [open, setOpen] = useState(false);
  const chosen = options.find((o) => o.key === value) ?? options[0];
  return (
    <FieldLabel label={label} el="div">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex w-full cursor-pointer items-center gap-3 rounded-md border border-navy/25 bg-white p-2 text-left text-[13px] hover:border-navy/60"
      >
        <Image src={chosen.src} alt="" width={72} height={48} className="h-12 w-18 shrink-0 rounded object-cover" />
        <span className="line-clamp-2 flex-1">{chosen.name}</span>
        <span className="font-semibold text-[#0038e8]">{open ? "Close" : "Change"}</span>
      </button>
      {open && (
        <div className="mt-2 grid max-h-80 grid-cols-2 gap-2 overflow-y-auto rounded-md border border-navy/15 bg-white p-2">
          {options.map((o) => (
            <button
              key={o.key}
              type="button"
              aria-pressed={o.key === value}
              onClick={() => {
                onChange(o.key);
                setOpen(false);
              }}
              className={`cursor-pointer rounded p-1 text-left text-[11px] leading-tight hover:bg-navy/8 ${o.key === value ? "outline-2 outline-[#0038e8]" : ""}`}
            >
              <Image src={o.src} alt="" width={150} height={90} className="mb-1 h-18 w-full rounded object-cover" />
              <span className="line-clamp-2">{o.name}</span>
            </button>
          ))}
        </div>
      )}
    </FieldLabel>
  );
}

function LinkInput({ value, onChange, label }: Input) {
  const id = useId();
  const wrong = Boolean(value?.trim()) && !isSafeLink(value.trim());
  return (
    <FieldLabel label={label}>
      <input
        value={value ?? ""}
        list={id}
        maxLength={500}
        aria-invalid={wrong}
        placeholder="/contact"
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-navy/25 bg-white px-3 py-2.5 text-[14px] aria-invalid:border-red-600"
      />
      <datalist id={id}>
        {Object.values(pages).map((p) => (
          <option key={p.path} value={p.path}>
            {p.name}
          </option>
        ))}
        <option value="#services">Service cards on the homepage</option>
        <option value="/services/marketing#social-media">Social Media</option>
      </datalist>
      {wrong && (
        <span role="alert" className="mt-1.5 block text-[12px] leading-snug font-normal text-red-700">
          Use a page like /contact, a section like #services, or a full https:// address.
        </span>
      )}
    </FieldLabel>
  );
}

function toField(prop: Prop): Field {
  const { label } = prop;
  switch (prop.kind) {
    case "text":
      return { type: prop.long ? "textarea" : "text", label, placeholder: prop.initial };
    case "link":
      return {
        type: "custom",
        label,
        render: ({ value, onChange }) => <LinkInput label={label} value={value} onChange={onChange} />,
      };
    case "picture":
    case "film":
      return {
        type: "custom",
        label,
        render: ({ value, onChange }) => (
          <MediaPicker
            label={label}
            value={value}
            onChange={onChange}
            options={prop.kind === "film" ? filmOptions : photoOptions}
          />
        ),
      };
    case "choice": {
      const options = Object.entries(prop.options).map(([value, name]) => ({ value, label: name }));
      return { type: options.length > 3 ? "select" : "radio", label, options };
    }
    case "group":
      return { type: "object", label, collapsible: true, defaultExpanded: false, objectFields: toFields(prop.of) };
    case "list":
      return {
        type: "array",
        label,
        min: prop.min,
        max: prop.max,
        arrayFields: toFields(prop.of),
        defaultItemProps: resolve(prop.of),
        getItemSummary: (item, i) => String(item.title || item.label || item.text || `Item ${(i ?? 0) + 1}`).slice(0, 40),
      };
  }
}

export const toFields = (shape: Shape): Record<string, Field> =>
  Object.fromEntries(Object.entries(shape).map(([key, prop]) => [key, toField(prop)]));
