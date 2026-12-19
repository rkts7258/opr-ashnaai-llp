import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { ResearchNotes } from "@/components/ResearchNotes";
import { focusAreas, governance, researchStudies } from "@/lib/site";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Working notes from the OPR ASHNAAI research desk: inference economics, agent reliability, evaluation methodology, multilingual benchmarks and applied deployment in India.",
  alternates: { canonical: "/research" },
};

export default function ResearchPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b">
        <div className="pointer-events-none absolute inset-0 grid-bg" aria-hidden="true" />
        <div className="container-x relative py-20 lg:py-28">
          <p className="eyebrow">Research desk</p>
          <h1 className="mt-6 max-w-3xl text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Working notes on how AI systems are built, measured and deployed.
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-mute">
            Our research is public because it is also our diligence. Every note below is a method we
            use when someone brings us a technical claim.
          </p>
        </div>
      </section>

      <section className="border-b">
        <div className="container-x py-20">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <p className="eyebrow">Notes &amp; studies</p>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
                {researchStudies.length} active and published workstreams.
              </h2>
            </Reveal>
          </div>
          <div className="mt-12">
            <ResearchNotes />
          </div>
        </div>
      </section>

      <section className="border-b bg-ink-2/40">
        <div className="container-x py-20">
          <Reveal>
            <p className="eyebrow">Research programme</p>
            <h2 className="mt-5 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Six questions we keep coming back to.
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-4 md:grid-cols-2">
            {focusAreas.map((area) => (
              <Reveal as="li" key={area.id} className="rounded-2xl border bg-ink/60 p-7">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs tracking-[0.2em] text-accent-2">{area.index}</span>
                  <span className="h-px flex-1 bg-line" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-lg font-medium text-paper">{area.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mute">{area.detail}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <div className="container-x py-20">
          <Reveal>
            <p className="eyebrow">Research integrity</p>
            <h2 className="mt-5 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              What we will and will not put our name on.
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-3xl border bg-line md:grid-cols-2">
            {governance.map((item) => (
              <li key={item.title} className="bg-ink-2/80 p-8">
                <h3 className="text-base font-medium text-paper">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mute">{item.body}</p>
              </li>
            ))}
          </ul>

          <div className="mt-14 flex flex-col gap-4 rounded-2xl border bg-ink-2/50 p-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-medium text-paper">Have a claim worth reproducing?</h3>
              <p className="mt-2 text-sm text-mute">
                Send it to the research desk with the method you used.
              </p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 rounded-full bg-accent px-6 py-3 text-center text-sm font-medium text-white transition-transform hover:-translate-y-0.5 glow-accent"
            >
              Contact the desk
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
