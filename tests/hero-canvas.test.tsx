import { afterEach, describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import { HeroCanvas } from "@/components/HeroCanvas";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("HeroCanvas", () => {
  it("renders a decorative, non-interactive host layer", () => {
    const { container } = render(<HeroCanvas />);
    const host = container.firstElementChild as HTMLElement | null;
    expect(host).not.toBeNull();
    expect(host).toHaveAttribute("aria-hidden", "true");
    // The layer must never swallow hero copy: clicks and pointer events pass through.
    expect(host?.className).toContain("pointer-events-none");
  });

  it("degrades quietly when WebGL is unavailable (jsdom has no GL context)", async () => {
    // jsdom throws "Not implemented" for getContext; a browser without WebGL returns null.
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);

    const before = document.querySelectorAll("canvas").length;
    const { unmount } = render(<HeroCanvas />);
    // Let the dynamically imported three chunk resolve and hit the WebGL guard.
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(document.querySelectorAll("canvas").length).toBe(before);
    expect(() => unmount()).not.toThrow();
  });
});
