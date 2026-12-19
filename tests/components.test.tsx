import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { FAQ } from "@/components/FAQ";
import { ResearchNotes } from "@/components/ResearchNotes";
import { ContactForm } from "@/components/ContactForm";
import { researchStudies } from "@/lib/site";

describe("ResearchNotes", () => {
  it("filters studies by tag and announces the result count", () => {
    render(<ResearchNotes />);
    expect(screen.getByText(`Showing ${researchStudies.length} of ${researchStudies.length} notes`)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Agents" }));
    expect(screen.getByText(/Showing 1 of/)).toBeInTheDocument();
    expect(screen.getByText(/Long-horizon agent reliability/)).toBeInTheDocument();
    expect(screen.queryByText(/Cost per useful token/)).not.toBeInTheDocument();
  });

  it("marks the active filter with aria-pressed", () => {
    render(<ResearchNotes />);
    const all = screen.getByRole("button", { name: "All" });
    expect(all).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "Evaluation" }));
    expect(all).toHaveAttribute("aria-pressed", "false");
  });
});

describe("FAQ", () => {
  it("expands and collapses answers", () => {
    render(<FAQ />);
    const first = screen.getByRole("button", { name: /What is OPR ASHNAAI LLP/ });
    expect(first).toHaveAttribute("aria-expanded", "true");

    fireEvent.click(first);
    expect(first).toHaveAttribute("aria-expanded", "false");

    const second = screen.getByRole("button", { name: /What stages do you work with/ });
    fireEvent.click(second);
    expect(second).toHaveAttribute("aria-expanded", "true");
  });
});

describe("ContactForm", () => {
  it("shows inline errors and does not submit invalid input", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    render(<ContactForm />);

    fireEvent.click(screen.getByRole("button", { name: /Send note/ }));

    expect(await screen.findByText("Please tell us your name.")).toBeInTheDocument();
    expect(screen.getByText(/An email address is required/)).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
  });

  it("submits valid input and confirms receipt", async () => {
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));
    render(<ContactForm />);

    fireEvent.change(screen.getByLabelText(/Name/), { target: { value: "Asha Menon" } });
    fireEvent.change(screen.getByLabelText(/Email/), { target: { value: "asha@example.com" } });
    fireEvent.change(screen.getByLabelText(/What are you working on/), {
      target: { value: "We built a contamination detector for Indic benchmarks and can share the harness." },
    });

    fireEvent.click(screen.getByRole("button", { name: /Send note/ }));

    await waitFor(() => expect(screen.getByTestId("contact-success")).toBeInTheDocument());
    expect(fetchSpy).toHaveBeenCalledWith(
      "/api/contact",
      expect.objectContaining({ method: "POST" }),
    );
    fetchSpy.mockRestore();
  });
});
