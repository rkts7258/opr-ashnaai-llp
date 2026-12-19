"use client";

import { useState } from "react";
import {
  LIMITS,
  fieldErrorId,
  inquiryTypes,
  validateContactPayload,
  type ContactFieldErrors,
  type ContactPayload,
  type InquiryType,
} from "@/lib/contact";

type Status = "idle" | "submitting" | "sent" | "error";

const EMPTY: ContactPayload = {
  name: "",
  email: "",
  organisation: "",
  inquiryType: "founder",
  message: "",
};

export function ContactForm() {
  const [values, setValues] = useState<ContactPayload>(EMPTY);
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");

  const update = <K extends keyof ContactPayload>(key: K, value: ContactPayload[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const check = validateContactPayload(values);
    if (!check.ok) {
      setErrors(check.errors);
      setStatus("idle");
      return;
    }

    setStatus("submitting");
    setServerMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(check.data),
      });

      if (response.status === 422) {
        const body = (await response.json()) as { errors?: ContactFieldErrors };
        setErrors(body.errors ?? {});
        setStatus("idle");
        return;
      }

      if (!response.ok) {
        setStatus("error");
        setServerMessage("Something went wrong on our side. Please email hello@oprashnaai.com instead.");
        return;
      }

      setStatus("sent");
      setValues(EMPTY);
      setErrors({});
    } catch {
      setStatus("error");
      setServerMessage("We could not reach the server. Please try again, or email hello@oprashnaai.com.");
    }
  };

  if (status === "sent") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-emerald-400/35 bg-emerald-400/5 p-8"
        data-testid="contact-success"
      >
        <h3 className="text-lg font-medium text-paper">Thank you — your note is in.</h3>
        <p className="mt-3 text-sm leading-relaxed text-mute">
          We read every submission. If there is a reason to talk, you will hear from one of us
          directly, usually within a week.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-full border border-line px-5 py-2.5 text-sm text-paper hover:border-accent"
        >
          Send another note
        </button>
      </div>
    );
  }

  const fieldClass = (field: keyof ContactPayload) =>
    `w-full rounded-xl border bg-ink/70 px-4 py-3 text-sm text-paper placeholder:text-mute/70 transition-colors ${
      errors[field] ? "border-red-400/70" : "border-line focus:border-accent"
    }`;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6" aria-label="Contact form">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-2 block text-sm text-paper">
            Name <span className="text-accent-2">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={LIMITS.name.max}
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? fieldErrorId("name") : undefined}
            className={fieldClass("name")}
            placeholder="Your full name"
          />
          {errors.name && (
            <p id={fieldErrorId("name")} className="mt-2 text-xs text-red-300">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="mb-2 block text-sm text-paper">
            Email <span className="text-accent-2">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={LIMITS.email.max}
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? fieldErrorId("email") : undefined}
            className={fieldClass("email")}
            placeholder="you@company.com"
          />
          {errors.email && (
            <p id={fieldErrorId("email")} className="mt-2 text-xs text-red-300">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-organisation" className="mb-2 block text-sm text-paper">
            Organisation
          </label>
          <input
            id="contact-organisation"
            name="organisation"
            type="text"
            autoComplete="organization"
            maxLength={LIMITS.organisation.max}
            value={values.organisation}
            onChange={(event) => update("organisation", event.target.value)}
            aria-invalid={Boolean(errors.organisation)}
            aria-describedby={errors.organisation ? fieldErrorId("organisation") : undefined}
            className={fieldClass("organisation")}
            placeholder="Company, lab or institution"
          />
          {errors.organisation && (
            <p id={fieldErrorId("organisation")} className="mt-2 text-xs text-red-300">
              {errors.organisation}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-inquiryType" className="mb-2 block text-sm text-paper">
            This is about
          </label>
          <select
            id="contact-inquiryType"
            name="inquiryType"
            value={values.inquiryType}
            onChange={(event) => update("inquiryType", event.target.value as InquiryType)}
            className={fieldClass("inquiryType")}
          >
            {inquiryTypes.map((option) => (
              <option key={option.value} value={option.value} className="bg-ink-2">
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-2 block text-sm text-paper">
          What are you working on? <span className="text-accent-2">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          required
          maxLength={LIMITS.message.max}
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? fieldErrorId("message") : undefined}
          className={`${fieldClass("message")} resize-y`}
          placeholder="The technical claim that makes it distinct, the evidence you have for it, and where you are in the build."
        />
        {errors.message ? (
          <p id={fieldErrorId("message")} className="mt-2 text-xs text-red-300">
            {errors.message}
          </p>
        ) : (
          <p className="mt-2 text-xs text-mute">
            {values.message.length.toLocaleString("en-IN")} /{" "}
            {LIMITS.message.max.toLocaleString("en-IN")} characters
          </p>
        )}
      </div>

      {status === "error" && (
        <p role="alert" className="rounded-xl border border-red-400/40 bg-red-400/5 p-4 text-sm text-red-200">
          {serverMessage}
        </p>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 glow-accent"
        >
          {status === "submitting" ? "Sending…" : "Send note"}
        </button>
        <p className="text-xs leading-relaxed text-mute">
          We use your details only to reply to this enquiry.
        </p>
      </div>
    </form>
  );
}
