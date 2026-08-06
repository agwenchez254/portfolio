"use client";

import { useState, type FormEvent } from "react";
import { validateEmail, validateMessage, validateName } from "@/lib/validation";

type FieldName = "name" | "email" | "message";

type FormState = {
  name: string;
  email: string;
  message: string;
};

type FormErrors = Partial<Record<FieldName, string>>;

const initialState: FormState = { name: "", email: "", message: "" };

const validators: Record<FieldName, (value: string) => { valid: boolean; message?: string }> = {
  name: validateName,
  email: validateEmail,
  message: validateMessage,
};

export function ContactForm() {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  function validateField(field: FieldName, value: string) {
    const result = validators[field](value);
    setErrors((prev) => ({ ...prev, [field]: result.valid ? undefined : result.message }));
    return result.valid;
  }

  function handleBlur(field: FieldName) {
    validateField(field, values[field]);
  }

  function handleChange(field: FieldName, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const fields: FieldName[] = ["name", "email", "message"];
    const results = fields.map((field) => validateField(field, values[field]));
    const isValid = results.every(Boolean);
    if (!isValid) return;

    setStatus("submitting");
    await new Promise((resolve) => setTimeout(resolve, 800));
    setStatus("success");
    setValues(initialState);
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-2xl border border-accent/30 bg-surface/60 p-8 text-center">
        <p className="text-lg font-semibold text-foreground">Message sent.</p>
        <p className="mt-2 text-sm text-foreground-muted">Thanks for reaching out — I&apos;ll get back to you soon.</p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-foreground-muted">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          value={values.name}
          onChange={(event) => handleChange("name", event.target.value)}
          onBlur={() => handleBlur("name")}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          className="mt-2 w-full rounded-md border border-border-strong bg-surface/60 px-4 py-2.5 text-foreground outline-none focus-visible:border-accent"
        />
        {errors.name ? (
          <p id="name-error" className="mt-1.5 text-sm text-red-400">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-foreground-muted">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={values.email}
          onChange={(event) => handleChange("email", event.target.value)}
          onBlur={() => handleBlur("email")}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          className="mt-2 w-full rounded-md border border-border-strong bg-surface/60 px-4 py-2.5 text-foreground outline-none focus-visible:border-accent"
        />
        {errors.email ? (
          <p id="email-error" className="mt-1.5 text-sm text-red-400">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-foreground-muted">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          onChange={(event) => handleChange("message", event.target.value)}
          onBlur={() => handleBlur("message")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className="mt-2 w-full rounded-md border border-border-strong bg-surface/60 px-4 py-2.5 text-foreground outline-none focus-visible:border-accent"
        />
        {errors.message ? (
          <p id="message-error" className="mt-1.5 text-sm text-red-400">
            {errors.message}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-md bg-accent px-6 py-3 text-sm font-semibold text-background transition-opacity hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
