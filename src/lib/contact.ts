export type InquiryType =
  | "founder"
  | "researcher"
  | "partner"
  | "press"
  | "other";

export type ContactPayload = {
  name: string;
  email: string;
  organisation: string;
  inquiryType: InquiryType;
  message: string;
};

export type ContactFieldErrors = Partial<Record<keyof ContactPayload, string>>;

export type ValidationResult =
  | { ok: true; data: ContactPayload }
  | { ok: false; errors: ContactFieldErrors };

export const inquiryTypes: { value: InquiryType; label: string }[] = [
  { value: "founder", label: "Founder / seeking investment" },
  { value: "researcher", label: "Researcher / research collaboration" },
  { value: "partner", label: "Partner / co-investment" },
  { value: "press", label: "Press or speaking" },
  { value: "other", label: "Other" },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ALLOWED_TYPES = new Set<InquiryType>(inquiryTypes.map((t) => t.value));

export const LIMITS = {
  name: { min: 2, max: 120 },
  organisation: { max: 160 },
  message: { min: 20, max: 4000 },
  email: { max: 254 },
} as const;

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

/**
 * Validates an untrusted contact-form payload. Shared by the API route handler
 * and the client form so the two never drift apart.
 */
export function validateContactPayload(raw: unknown): ValidationResult {
  const source = (raw ?? {}) as Record<string, unknown>;
  const errors: ContactFieldErrors = {};

  const name = asString(source.name);
  if (!name) errors.name = "Please tell us your name.";
  else if (name.length < LIMITS.name.min) errors.name = "That name looks a little short.";
  else if (name.length > LIMITS.name.max) errors.name = "Please keep your name under 120 characters.";

  const email = asString(source.email);
  if (!email) errors.email = "An email address is required so we can reply.";
  else if (email.length > LIMITS.email.max || !EMAIL_RE.test(email))
    errors.email = "That email address does not look valid.";

  const organisation = asString(source.organisation);
  if (organisation.length > LIMITS.organisation.max)
    errors.organisation = "Please keep the organisation field under 160 characters.";

  const rawType = asString(source.inquiryType);
  const inquiryType: InquiryType = ALLOWED_TYPES.has(rawType as InquiryType)
    ? (rawType as InquiryType)
    : "other";
  if (rawType && !ALLOWED_TYPES.has(rawType as InquiryType))
    errors.inquiryType = "Please choose one of the listed inquiry types.";

  const message = asString(source.message);
  if (!message) errors.message = "Add a short note so we know what this is about.";
  else if (message.length < LIMITS.message.min)
    errors.message = `A little more detail helps — at least ${LIMITS.message.min} characters.`;
  else if (message.length > LIMITS.message.max)
    errors.message = "Please keep the note under 4,000 characters.";

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: { name, email, organisation, inquiryType, message },
  };
}

export function fieldErrorId(field: keyof ContactPayload): string {
  return `contact-${field}-error`;
}
