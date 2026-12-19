import { describe, expect, it } from "vitest";
import { POST } from "@/app/api/contact/route";

function post(body: unknown) {
  return POST(
    new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );
}

describe("POST /api/contact", () => {
  it("returns 200 for a valid payload", async () => {
    const response = await post({
      name: "Asha Menon",
      email: "asha@example.com",
      organisation: "Example Labs",
      inquiryType: "founder",
      message: "We have a reproducible evaluation harness for agentic tool-use tasks in production.",
    });
    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ ok: true, received: "founder" });
  });

  it("returns 422 with field errors for an invalid payload", async () => {
    const response = await post({ name: "", email: "nope", message: "short" });
    expect(response.status).toBe(422);
    const body = (await response.json()) as { ok: boolean; errors: Record<string, string> };
    expect(body.ok).toBe(false);
    expect(body.errors.email).toBeTruthy();
    expect(body.errors.name).toBeTruthy();
    expect(body.errors.message).toBeTruthy();
  });

  it("returns 400 when the body is not JSON", async () => {
    const response = await post("not json");
    expect(response.status).toBe(400);
  });
});
