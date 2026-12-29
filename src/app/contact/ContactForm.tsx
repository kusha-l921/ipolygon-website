"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Arrow, buttonClass } from "@/components/ui/Button";
import { company } from "@/data/siteContent";

type Field = "name" | "email" | "phone" | "message";
type Values = Record<Field, string>;

const empty: Values = { name: "", email: "", phone: "", message: "" };

const fields: { id: Field; label: string; type: string; autoComplete: string }[] = [
  { id: "name", label: "Name", type: "text", autoComplete: "name" },
  { id: "email", label: "Email", type: "email", autoComplete: "email" },
  { id: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
  { id: "message", label: "Message", type: "textarea", autoComplete: "off" },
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

export function ContactForm() {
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
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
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
          <h2 className="display text-[38px]">Your message is ready.</h2>
          <p className="mt-5 max-w-[46ch] text-[17px] leading-relaxed text-muted">
            We have filled it in for you in your email. Press send there and it will reach our team.
          </p>
          <p className="mt-4 max-w-[46ch] text-[17px] leading-relaxed text-muted">
            Nothing opened? Write to us at{" "}
            <a href={`mailto:${company.email}`} className="font-medium text-accent underline underline-offset-4">
              {company.email}
            </a>
            .
          </p>
          <button
            type="button"
            onClick={() => setDone(false)}
            className="mt-8 cursor-pointer font-medium underline underline-offset-4 hover:text-accent"
          >
            Back to the form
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
                "mt-2 block w-full rounded-[14px] border border-navy/40 bg-paper px-4 py-3 text-[17px] transition-colors hover:border-ink focus:border-accent focus:outline-2 focus:outline-offset-0 focus:outline-accent aria-invalid:border-red-600",
            };
            return (
              <div key={f.id}>
                <label htmlFor={f.id} className="font-medium">
                  {f.label}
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
          <button type="submit" className={`cursor-pointer ${buttonClass("primary")}`}>
            Send Message <Arrow />
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
