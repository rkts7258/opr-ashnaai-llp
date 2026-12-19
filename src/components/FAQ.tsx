"use client";

import { useState } from "react";
import { faqs } from "@/lib/site";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <ul className="divide-y divide-line rounded-2xl border bg-ink-2/50">
      {faqs.map((item, index) => {
        const expanded = open === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-button-${index}`;
        return (
          <li key={item.question}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : index)}
                className="flex w-full items-center justify-between gap-6 px-5 py-5 text-left text-base text-paper transition-colors hover:text-accent-2 sm:px-7"
              >
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-lg transition-transform duration-300 ${
                    expanded ? "rotate-45 border-accent text-accent-2" : ""
                  }`}
                >
                  +
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!expanded}
              className="px-5 pb-6 text-sm leading-relaxed text-mute sm:px-7"
            >
              {item.answer}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
