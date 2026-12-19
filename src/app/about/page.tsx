import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { company, incorporationNote, registration, thesisPillars } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "OPR ASHNAAI LLP is a research and investment partnership for applied artificial intelligence: how the two desks work together, what we look for, and how we govern our work.",
  alternates: { canonical: "/about" },
};

const desks = [
  {
    name: "Research desk",
    body: "An independent desk that studies applied AI systems and publishes what it finds. It sets the technical standards the firm uses to judge any claim — including our own investments.",
    outputs: ["Working notes", "Reproduction studies", "Benchmark audits"],
  },
  {
    name: "Investment desk",
    body: "Deploys patient capital into pre-seed and seed teams with a technically distinct position in applied AI, plus research grants where a question is worth funding before it is a company.",
    outputs: ["Pre-seed & seed equity", "Research grants", "Co-investments"],
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b">
        <div className="pointer-events-none absolute inset-0 grid-bg" aria-hidden="true" />
        <div className="container-x relative py-20 lg:py-28">
          <p className="eyebrow">About {company.shortName}</p>
          <h1 className="mt-6 max-w-3xl text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            A small partnership built around one idea: evidence first.
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-mute">
            {company.name} is a {company.legalForm.toLowerCase()} registered in {company.location},
            with its office in Greater Noida, Uttar Pradesh. We operate two desks — research and
            investment — that share conclusions but never shortcuts.
          </p>
        </div>
      </section>

      <section className="border-b">
        <div className="container-x py-20">
          <Reveal>
            <p className="eyebrow">Registration</p>
            <h2 className="mt-5 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Registered with the Ministry of Corporate Affairs.
            </h2>
            <p className="mt-5 max-w-2xl text-pretty text-sm leading-relaxed text-mute">
              {incorporationNote} Registration status can be verified on mca.gov.in.
            </p>
          </Reveal>
          <Reveal delay={0.06} className="mt-10 overflow-hidden rounded-2xl border bg-ink/60">
            <dl className="divide-y divide-line">
              {registration.map((row) => (
                <div key={row.label} className="grid gap-1 px-6 py-4 sm:grid-cols-[240px_1fr] sm:gap-6">
                  <dt className="text-xs uppercase tracking-[0.12em] text-mute">{row.label}</dt>
                  <dd className="text-sm leading-relaxed text-paper">{row.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="border-b">
        <div className="container-x py-20">
          <div className="grid gap-px overflow-hidden rounded-3xl border bg-line md:grid-cols-2">
            {desks.map((desk, index) => (
              <Reveal key={desk.name} delay={index * 0.07} className="bg-ink-2/80 p-8 lg:p-10">
                <p className="font-mono text-xs tracking-[0.2em] text-accent-2">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-5 text-2xl font-medium tracking-tight text-paper">{desk.name}</h2>
                <p className="mt-4 text-sm leading-relaxed text-mute">{desk.body}</p>
                <ul className="mt-8 space-y-2.5">
                  {desk.outputs.map((output) => (
                    <li key={output} className="flex items-center gap-3 text-sm text-paper">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent-2" aria-hidden="true" />
                      {output}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b bg-ink-2/40">
        <div className="container-x py-20">
          <Reveal>
            <p className="eyebrow">Operating principles</p>
            <h2 className="mt-5 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              The same four commitments, applied to the firm itself.
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-4 md:grid-cols-2">
            {thesisPillars.map((pillar) => (
              <Reveal as="li" key={pillar.title} className="rounded-2xl border bg-ink/60 p-7">
                <h3 className="text-lg font-medium text-paper">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mute">{pillar.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b">
        <div className="container-x py-20">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
            <Reveal>
              <p className="eyebrow">Where we stand</p>
              <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                India-based, globally curious.
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="space-y-5 text-base leading-relaxed text-mute">
              <p>
                Most of the world&apos;s applied AI is being deployed under conditions that were never
                designed into it: two dozen languages, uneven connectivity, regulatory systems in
                motion and a user base that spans three orders of magnitude in income.
              </p>
              <p>
                We think those conditions are a research advantage, not a handicap. A model that
                works reliably for a first-time user on a mid-range phone in a regional language is
                a harder and more valuable artefact than a demo that works on a benchmark.
              </p>
              <p>
                We are happy to be small. A partnership that can read a paper, run the experiment and
                write a cheque without a committee is a useful thing for the right founder.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section>
        <div className="container-x py-20">
          <Reveal className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-ink-3 via-ink-2 to-ink p-10 lg:p-16">
            <div className="max-w-2xl">
              <p className="eyebrow">Next step</p>
              <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                Tell us what you are working on.
              </h2>
              <p className="mt-5 text-pretty text-base leading-relaxed text-mute">
                We reply to every serious note. If the technical claim is interesting, we will
                reproduce it before we talk about anything else.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5 glow-accent"
                >
                  Start a conversation
                </Link>
                <Link
                  href="/research"
                  className="inline-flex items-center justify-center rounded-full border border-line px-7 py-3.5 text-sm text-paper transition-colors hover:border-accent"
                >
                  Read the research
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
