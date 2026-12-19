import { describe, expect, it } from "vitest";
import { validateContactPayload } from "@/lib/contact";

const valid = {
  name: "Asha Menon",
  email: "asha@example.com",
  organisation: "Example Labs",
  inquiryType: "founder",
  message: "We built an evaluation harness that detects benchmark contamination at scale.",
};

describe("validateContactPayload", () => {
  it("accepts a well-formed payload and trims fields", () => {
    const result = validateContactPayload({
      ...valid,
      name: "  Asha Menon  ",
      message: `  ${valid.message}  `,
    });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.name).toBe("Asha Menon");
      expect(result.data.message).toBe(valid.message);
      expect(result.data.inquiryType).toBe("founder");
    }
  });

  it("rejects an empty submission", () => {
    const result = validateContactPayload({});
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(Object.keys(result.errors).sort()).toEqual(["email", "message", "name"]);
    }
  });

  it("rejects malformed email addresses", () => {
    for (const email of ["asha", "asha@", "asha@example", "a b@example.com"]) {
      const result = validateContactPayload({ ...valid, email });
      expect(result.ok).toBe(false);
      if (!result.ok) expect(result.errors.email).toMatch(/valid/i);
    }
  });

  it("rejects a short message and an over-long message", () => {
    const tooShort = validateContactPayload({ ...valid, message: "too short" });
    expect(tooShort.ok).toBe(false);
    if (!tooShort.ok) expect(tooShort.errors.message).toMatch(/20 characters/);

    const tooLong = validateContactPayload({ ...valid, message: "x".repeat(4001) });
    expect(tooLong.ok).toBe(false);
    if (!tooLong.ok) expect(tooLong.errors.message).toMatch(/4,000/);
  });

  it("falls back to 'other' for an unrecognised inquiry type", () => {
    const result = validateContactPayload({ ...valid, inquiryType: "recruiter" });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.inquiryType).toBeDefined();

    const blank = validateContactPayload({ ...valid, inquiryType: "" });
    expect(blank.ok).toBe(true);
    if (blank.ok) expect(blank.data.inquiryType).toBe("other");
  });

  it("requires an organisation-free payload to still pass", () => {
    const result = validateContactPayload({ ...valid, organisation: "" });
    expect(result.ok).toBe(true);
  });
});
