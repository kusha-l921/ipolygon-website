"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Arrow, buttonClass } from "@/components/ui/Button";
import type { BlockProps } from "@/lib/studio/blocks";

type Field = "name" | "email" | "phone" | "message";
type Values = Record<Field, string>;

const empty: Values = { name: "", email: "", phone: "", message: "" };

const fields: { id: Field; type: string; autoComplete: string }[] = [
  { id: "name", type: "text", autoComplete: "name" },
  { id: "email", type: "email", autoComplete: "email" },
  { id: "phone", type: "tel", autoComplete: "tel" },
  { id: "message", type: "textarea", autoComplete: "off" },
];

function validate(v: Values) {
  const errors: Partial<Values> = {};
  if (!v.name.trim()) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()))
    errors.email = "Please enter a full email address, like name@example.com.";
  const digits = v.phone.replace(/\D/g, "").length;
  if (digits < 7 || digits > 15 || /[^\d\s()+.-]/.test(v.phone))
    errors.phone = "Please enter a phone number we can reach you on.";
  if (!v.message.trim()) errors.message = "Please tell us what you need help with.";
  return errors;
}

type Words = Pick<BlockProps<"ContactFormSection">, "form" | "done">;

export function ContactForm({ to, form, done: after }: Words & { to: string }) {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Values>>({});
  const [done, setDone] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const firstBad = fields.find((f) => found[f.id]);
    if (firstBad) {
      document.getElementById(firstBad.id)?.focus();
      return;
    }
    // There is no mail service yet, so the message is sent from the visitor's own email.
    // To send directly, replace this with a request to your form service.
    const subject = `New enquiry from ${values.name.trim()}`;
    const body = `${values.message.trim()}\n\nName: ${values.name.trim()}\nEmail: ${values.email.trim()}\nPhone: ${values.phone.trim()}`;
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDone(true);
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      {done ? (
        <motion.div
          key="done"
          role="status"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="py-10"
        >
          <h2 className="display text-[38px]">{after.title}</h2>
          <p className="mt-5 max-w-[46ch] text-[17px] leading-relaxed text-muted">
            {after.text}
          </p>
          <p className="mt-4 max-w-[46ch] text-[17px] leading-relaxed text-muted">
            {after.help}{" "}
            <a href={`mailto:${to}`} className="font-medium text-accent underline underline-offset-4">
              {to}
            </a>
            .
          </p>
          <button
            type="button"
            onClick={() => setDone(false)}
            className="mt-8 cursor-pointer font-medium underline underline-offset-4 hover:text-accent"
          >
            {after.back}
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          noValidate
          onSubmit={submit}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="space-y-6"
        >
          {fields.map((f) => {
            const error = errors[f.id];
            const shared = {
              id: f.id,
              name: f.id,
              autoComplete: f.autoComplete,
              required: true,
              value: values[f.id],
              "aria-invalid": Boolean(error),
              "aria-describedby": error ? `${f.id}-error` : undefined,
              onChange: (e: { target: { value: string } }) => {
                const value = e.target.value;
                setValues((v) => ({ ...v, [f.id]: value }));
                setErrors((x) => ({ ...x, [f.id]: undefined }));
              },
              className:
                "mt-2 block w-full round-14 border border-[#cbd3e0] bg-paper px-4 py-3 text-[17px] transition-colors hover:border-muted focus:border-accent focus:bg-white focus:outline-3 focus:outline-offset-0 focus:outline-accent/25 aria-invalid:border-red-600",
            };
            return (
              <div key={f.id}>
                <label htmlFor={f.id} className="font-medium">
                  {form[f.id]}
                </label>
                {f.type === "textarea" ? <textarea rows={5} {...shared} /> : <input type={f.type} {...shared} />}
                {error && (
                  <p id={`${f.id}-error`} className="mt-2 text-[15px] text-red-700">
                    {error}
                  </p>
                )}
              </div>
            );
          })}
          <button type="submit" className={`w-full cursor-pointer sm:w-auto sm:px-9 ${buttonClass("primary")}`}>
            {form.button} <Arrow />
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
