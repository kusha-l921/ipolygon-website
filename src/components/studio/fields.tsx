"use client";

import { useId } from "react";
import { FieldLabel, type Field } from "@puckeditor/core";
import { groupHref, gtmGroups, gtmServices, serviceHref } from "@/lib/gtm-services";
import { pages } from "@/lib/studio/pages";
import { isSafeLink, resolve, type Prop, type Shape } from "@/lib/studio/schema";

type Input = { value: string; onChange: (value: string) => void; label: string };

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
        <option value="#services">GTM pillars on the homepage</option>
        {gtmGroups.map((g) => (
          <option key={g.slug} value={groupHref(g)}>
            {g.name}
          </option>
        ))}
        {gtmServices.map((s) => (
          <option key={s.slug} value={serviceHref(s)}>
            {s.name}
          </option>
        ))}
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
