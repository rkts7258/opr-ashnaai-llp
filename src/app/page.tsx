import Link from "next/link";
import { Counter } from "@/components/Counter";
import { HeroCanvas } from "@/components/HeroCanvas";
import { Reveal } from "@/components/Reveal";
import { focusAreas, processSteps, thesisPillars } from "@/lib/site";

const heroStats = [
  { label: "Research notes", value: 4, suffix: "" },
  { label: "Focus areas", value: 6, suffix: "" },
  { label: "Time to first reply", value: 7, suffix: " days" },
];

const approach = processSteps;

export default function HomePage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 grid-bg" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <HeroCanvas />
        </div>
        <div
          className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full opacity-40 blur-[120px]"
          style={{ background: "radial-gradient(circle, #4f7cff 0%, transparent 65%)" }}
          aria-hidden="true"
        />

        <div className="container-x relative pb-24 pt-20 sm:pt-28 lg:pb-32">
          <p className="eyebrow">OPR ASHNAAI LLP · India</p>
          <h1 className="mt-6 max-w-4xl text-balance text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Research capital for{" "}
            <span className="bg-gradient-to-r from-accent via-accent-2 to-accent bg-clip-text text-transparent">
              applied artificial intelligence
            </span>
          </h1>
          <p className="mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-mute">
            We study how intelligent systems are actually built, measured and deployed — and we back
            the teams whose work holds up when we reproduce it ourselves.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/research"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-paper px-7 py-3.5 text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
            >
              Read the research
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M1 7h11M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-line px-7 py-3.5 text-sm text-paper transition-colors hover:border-accent"
            >
              Pitch us a thesis
            </Link>
          </div>

          <dl className="mt-16 grid max-w-3xl grid-cols-1 gap-px overflow-hidden rounded-2xl border bg-line sm:grid-cols-3">
            {heroStats.map((stat) => (
              <div key={stat.label} className="bg-ink-2/80 px-6 py-7">
                <dt className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-mute">
                  {stat.label}
                </dt>
                <dd className="mt-3 text-3xl font-semibold tracking-tight text-paper">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── Thesis ───────────────────────────────────────────── */}
      <section id="approach" className="relative border-t">
        <div className="container-x py-20 lg:py-28">
          <Reveal>
            <p className="eyebrow">How we think</p>
            <h2 className="mt-5 max-w-3xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Four commitments that shape every position we take.
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border bg-line md:grid-cols-2">
            {thesisPillars.map((pillar, index) => (
              <Reveal
                key={pillar.title}
                delay={index * 0.06}
                className="flex flex-col bg-ink-2/80 p-8 lg:p-10"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-xl font-medium leading-snug text-paper">{pillar.title}</h3>
                  <span className="font-mono text-xs text-accent-2">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-mute">{pillar.body}</p>
                <div className="mt-8 border-t pt-5">
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-mute">
                    {pillar.metricLabel}
                  </p>
                  <p className="mt-1.5 text-sm text-paper">{pillar.metricValue}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Focus areas ──────────────────────────────────────── */}
      <section id="focus" className="relative border-t bg-ink-2/40">
        <div className="container-x py-20 lg:py-28">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <p className="eyebrow">Where we look</p>
              <h2 className="mt-5 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                Six areas where applied AI is still being decided.
              </h2>
            </Reveal>
            <Link
              href="/research"
              className="shrink-0 text-sm text-accent-2 underline-offset-4 hover:underline"
            >
              See the research desk →
            </Link>
          </div>

          <Reveal className="mt-14">
            <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {focusAreas.map((area) => (
                <li
                  key={area.id}
                  className="group flex flex-col rounded-2xl border bg-ink/60 p-7 transition-colors hover:border-accent/50"
                >
                  <span className="font-mono text-xs tracking-[0.2em] text-accent-2">
                    {area.index}
                  </span>
                  <h3 className="mt-5 text-lg font-medium leading-snug text-paper">{area.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-mute">{area.summary}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {area.signals.map((signal) => (
                      <li
                        key={signal}
                        className="rounded-md border border-line px-2 py-1 font-mono text-[0.62rem] tracking-wider text-mute transition-colors group-hover:border-accent/30"
                      >
                        {signal}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ── Process ──────────────────────────────────────────── */}
      <section id="process" className="border-t">
        <div className="container-x py-20 lg:py-28">
          <Reveal>
            <p className="eyebrow">How we work</p>
            <h2 className="mt-5 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Research first, capital second.
            </h2>
          </Reveal>

          <ol className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {approach.map((item, index) => (
              <Reveal as="li" key={item.step} delay={index * 0.07}>
                <div className="flex items-center gap-3">
                  <span className="grid h-8 w-8 place-items-center rounded-full border border-accent/40 font-mono text-[0.7rem] text-accent-2">
                    {item.step}
                  </span>
                  <span className="h-px flex-1 bg-line" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-base font-medium text-paper">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-mute">{item.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="border-t">
        <div className="container-x py-20 lg:py-24">
          <Reveal className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-ink-3 via-ink-2 to-ink p-10 lg:p-16">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-50 blur-[90px]"
              style={{ background: "radial-gradient(circle, #22d3ee 0%, transparent 70%)" }}
              aria-hidden="true"
            />
            <div className="relative max-w-2xl">
              <p className="eyebrow">Work with us</p>
              <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                If the claim is technical, we want to test it.
              </h2>
              <p className="mt-5 text-pretty text-base leading-relaxed text-mute">
                Founders, researchers and co-investors are all welcome to write in. Tell us what you
                are building and what evidence you already have.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5 glow-accent"
                >
                  Start a conversation
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center rounded-full border border-line px-7 py-3.5 text-sm text-paper transition-colors hover:border-accent"
                >
                  About the partnership
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
