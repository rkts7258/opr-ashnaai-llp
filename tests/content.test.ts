import { describe, expect, it } from "vitest";
import {
  company,
  faqs,
  focusAreas,
  primaryNav,
  registration,
  registeredOfficeLine,
  researchStudies,
  thesisPillars,
} from "@/lib/site";

describe("site content integrity", () => {
  it("exposes a non-empty primary navigation with real routes", () => {
    expect(primaryNav.length).toBeGreaterThan(2);
    for (const item of primaryNav) {
      expect(item.href.startsWith("/")).toBe(true);
      expect(item.href).not.toBe("#");
      expect(item.label.length).toBeGreaterThan(1);
    }
  });

  it("defines six focus areas with unique ids", () => {
    expect(focusAreas).toHaveLength(6);
    const ids = new Set(focusAreas.map((a) => a.id));
    expect(ids.size).toBe(6);
    for (const area of focusAreas) {
      expect(area.summary.length).toBeGreaterThan(40);
      expect(area.signals.length).toBeGreaterThan(0);
    }
  });

  it("has research notes with unique codes and statuses", () => {
    const codes = new Set(researchStudies.map((s) => s.code));
    expect(codes.size).toBe(researchStudies.length);
    for (const study of researchStudies) {
      expect(study.title.length).toBeGreaterThan(10);
      expect(["Published", "In progress", "Scheduled"]).toContain(study.status);
    }
  });

  it("defines thesis pillars, FAQs and company identity", () => {
    expect(thesisPillars).toHaveLength(4);
    expect(faqs.length).toBeGreaterThanOrEqual(4);
    expect(company.name).toBe("OPR ASHNAAI LLP");
    expect(company.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });

  it("carries the MCA incorporation identifiers and registered office", () => {
    expect(company.llpin).toBe("ADE-1689");
    expect(company.pan).toBe("AAKFO5937E");
    expect(company.tan).toBe("MRTO03703A");
    expect(company.incorporatedOn).toBe("2026-11-16");
    expect(registration.map((row) => row.label)).toContain("LLP Identification Number (LLPIN)");
    expect(registeredOfficeLine).toContain("201306");
  });
});
