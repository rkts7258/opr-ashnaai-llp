import { NextResponse } from "next/server";
import { validateContactPayload } from "@/lib/contact";

export async function POST(request: Request) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, errors: { message: "Request body must be valid JSON." } },
      { status: 400 },
    );
  }

  const result = validateContactPayload(raw);
  if (!result.ok) {
    return NextResponse.json({ ok: false, errors: result.errors }, { status: 422 });
  }

  // No mail provider is wired up in this build. The validated payload is
  // acknowledged so the client can confirm receipt; integrate a provider here.
  return NextResponse.json({ ok: true, received: result.data.inquiryType }, { status: 200 });
}
