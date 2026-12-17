"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { contact, isPlaceholder } from "@/data/site";
import { ArrowUpRight } from "./ui/Icons";

type Status = "idle" | "sending" | "success" | "mailto" | "error";
type Fields = { name: string; email: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(fields: Fields): Errors {
  const errors: Errors = {};
  if (fields.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!emailPattern.test(fields.email.trim())) errors.email = "Please enter a valid email address.";
  if (fields.message.trim().length < 10) errors.message = "Please write a few more words (10+ characters).";
  return errors;
}

const inputClass =
  "peer w-full rounded-2xl border border-line bg-ink/60 px-5 pt-7 pb-3 text-base text-paper outline-none transition-colors duration-300 placeholder:text-transparent hover:border-paper/30 focus:border-accent aria-[invalid=true]:border-accent";

const labelClass =
  "pointer-events-none absolute top-5 left-5 origin-left text-paper/50 transition-all duration-300 peer-focus:top-2.5 peer-focus:text-xs peer-focus:text-accent peer-[:not(:placeholder-shown)]:top-2.5 peer-[:not(:placeholder-shown)]:text-xs";

export default function ContactForm() {
  const [fields, setFields] = useState<Fields>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const { form } = contact;

  const update = (key: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((err) => ({ ...err, [key]: undefined }));
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }

    // No form service set up: open the visitor's email app with the message filled in
    if (!contact.formEndpoint) {
      if (isPlaceholder(contact.email)) {
        setStatus("error");
        return;
      }
      const subject = encodeURIComponent(`New message from ${fields.name}`);
      const body = encodeURIComponent(`${fields.message}\n\n— ${fields.name} (${fields.email})`);
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
      setStatus("mailto");
      return;
    }

    // Form service (e.g. Formspree) set up in data/site.ts
    try {
      setStatus("sending");
      const res = await fetch(contact.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(fields),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setStatus("success");
      setFields({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const statusText =
    status === "success"
      ? form.success
      : status === "mailto"
        ? form.mailtoSuccess
        : status === "error"
          ? form.error
          : "";

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="rounded-[28px] border border-line bg-ink-soft/70 p-6 backdrop-blur sm:p-9"
      aria-describedby="contact-status"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="name" label={form.nameLabel} error={errors.name}>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder={form.nameLabel}
            value={fields.name}
            onChange={update("name")}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={inputClass}
          />
        </Field>
        <Field id="email" label={form.emailLabel} error={errors.email}>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder={form.emailLabel}
            value={fields.email}
            onChange={update("email")}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={inputClass}
          />
        </Field>
        <Field id="message" label={form.messageLabel} error={errors.message} className="sm:col-span-2">
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            placeholder={form.messageLabel}
            value={fields.message}
            onChange={update("message")}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            className={`${inputClass} resize-none`}
          />
        </Field>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group relative isolate inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-accent px-8 py-4 text-sm font-semibold text-ink transition-transform duration-300 before:absolute before:inset-0 before:-z-10 before:translate-y-full before:rounded-full before:bg-paper before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.16,1,0.3,1)] hover:before:translate-y-0 active:scale-[0.98] disabled:opacity-60"
        >
          {status === "sending" ? form.sending : form.submit}
          <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
        </button>

        <div id="contact-status" role="status" aria-live="polite" className="min-h-6 text-sm">
          <AnimatePresence mode="wait">
            {statusText && (
              <motion.p
                key={status}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className={status === "error" ? "text-accent" : "text-paper/80"}
              >
                {statusText}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  className = "",
  children,
}: {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <div className="relative">
        {children}
        <label htmlFor={`contact-${id}`} className={labelClass}>
          {label}
        </label>
      </div>
      {error && (
        <p id={`contact-${id}-error`} className="mt-2 pl-2 text-sm text-accent">
          {error}
        </p>
      )}
    </div>
  );
}
