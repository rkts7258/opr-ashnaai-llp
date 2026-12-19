import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { FAQ } from "@/components/FAQ";
import { Reveal } from "@/components/Reveal";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with OPR ASHNAAI LLP — founder pitches, research collaboration, co-investment and press enquiries.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b">
        <div className="pointer-events-none absolute inset-0 grid-bg" aria-hidden="true" />
        <div className="container-x relative py-20 lg:py-24">
          <p className="eyebrow">Contact</p>
          <h1 className="mt-6 max-w-3xl text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Start a conversation.
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-mute">
            Founder pitch, research collaboration, co-investment or press — all of it lands in the
            same inbox and all of it gets read.
          </p>
        </div>
      </section>

      <section className="border-b">
        <div className="container-x grid gap-12 py-20 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <Reveal>
              <h2 className="text-2xl font-semibold tracking-tight">Send a note</h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-mute">
                The more specific the technical claim, the faster we can tell whether it is worth a
                conversation. Method and evidence beat adjectives.
              </p>
            </Reveal>
            <Reveal delay={0.08} className="mt-8">
              <ContactForm />
            </Reveal>
          </div>

          <aside className="space-y-4">
            <Reveal className="rounded-2xl border bg-ink-2/60 p-7">
              <h2 className="eyebrow">Direct</h2>
              <ul className="mt-5 space-y-4 text-sm">
                <li>
                  <p className="text-mute">General enquiries</p>
                  <a
                    href={`mailto:${company.email}`}
                    className="mt-1 inline-block font-mono text-xs tracking-wide text-accent-2 hover:underline"
                  >
                    {company.email}
                  </a>
                </li>
                <li>
                  <p className="text-mute">Research desk</p>
                  <a
                    href={`mailto:${company.researchEmail}`}
                    className="mt-1 inline-block font-mono text-xs tracking-wide text-accent-2 hover:underline"
                  >
                    {company.researchEmail}
                  </a>
                </li>
              </ul>
            </Reveal>

            <Reveal delay={0.06} className="rounded-2xl border bg-ink-2/60 p-7">
              <h2 className="eyebrow">Entity</h2>
              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="text-mute">Registered name</dt>
                  <dd className="mt-1 text-paper">{company.name}</dd>
                </div>
                <div>
                  <dt className="text-mute">Structure</dt>
                  <dd className="mt-1 text-paper">{company.legalForm}</dd>
                </div>
                <div>
                  <dt className="text-mute">LLPIN</dt>
                  <dd className="mt-1 font-mono text-xs tracking-wide text-paper">{company.llpin}</dd>
                </div>
                <div>
                  <dt className="text-mute">Incorporated</dt>
                  <dd className="mt-1 text-paper">{company.incorporatedOnLabel}</dd>
                </div>
                <div>
                  <dt className="text-mute">Registered office</dt>
                  <dd className="mt-1 leading-relaxed text-paper">
                    {company.registeredOffice.line1}, {company.registeredOffice.city},{" "}
                    {company.registeredOffice.state} {company.registeredOffice.postalCode}
                  </dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={0.1} className="rounded-2xl border border-accent/25 bg-accent/5 p-7">
              <h2 className="eyebrow">For founders</h2>
              <p className="mt-4 text-sm leading-relaxed text-mute">
                Include three things and we can move quickly: what you built, the claim that makes it
                technically distinct, and the measurement that supports it.
              </p>
            </Reveal>
          </aside>
        </div>
      </section>

      <section>
        <div className="container-x py-20">
          <Reveal>
            <p className="eyebrow">Questions</p>
            <h2 className="mt-5 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              The things people ask before writing in.
            </h2>
          </Reveal>
          <div className="mt-12">
            <FAQ />
          </div>
        </div>
      </section>
    </>
  );
}
