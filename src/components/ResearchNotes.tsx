"use client";

import { useMemo, useState } from "react";
import { researchStudies } from "@/lib/site";

const FILTERS = ["All", "Inference", "Agents", "Evaluation", "Multilingual", "Verticals"] as const;
type Filter = (typeof FILTERS)[number];

export function ResearchNotes() {
  const [filter, setFilter] = useState<Filter>("All");

  const visible = useMemo(() => {
    if (filter === "All") return researchStudies;
    return researchStudies.filter((study) => study.tags.includes(filter));
  }, [filter]);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter research notes by topic">
        {FILTERS.map((item) => {
          const active = item === filter;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              aria-pressed={active}
              className={`rounded-full border px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.14em] transition-colors ${
                active
                  ? "border-accent bg-accent/15 text-paper"
                  : "border-line text-mute hover:border-accent/50 hover:text-paper"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      <p className="mt-6 font-mono text-xs text-mute" aria-live="polite">
        Showing {visible.length} of {researchStudies.length} notes
      </p>

      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        {visible.map((study) => (
          <li
            key={study.code}
            className="group flex flex-col rounded-2xl border bg-ink-2/70 p-6 transition-colors hover:border-accent/45"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[0.68rem] tracking-[0.18em] text-accent-2">
                {study.code}
              </span>
              <span
                className={`rounded-full border px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-wider ${
                  study.status === "Published"
                    ? "border-emerald-400/40 text-emerald-300"
                    : study.status === "In progress"
                      ? "border-accent/45 text-accent-2"
                      : "border-line text-mute"
                }`}
              >
                {study.status}
              </span>
            </div>
            <h3 className="mt-5 text-pretty text-lg font-medium leading-snug text-paper">
              {study.title}
            </h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-mute">{study.abstract}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {study.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-line px-2 py-1 font-mono text-[0.62rem] tracking-wider text-mute"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      {visible.length === 0 && (
        <p className="mt-8 rounded-2xl border border-dashed p-8 text-center text-sm text-mute">
          No notes in this topic yet — new working notes are added as studies complete.
        </p>
      )}
    </div>
  );
}
