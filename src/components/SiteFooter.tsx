import Link from "next/link";
import { company, focusAreas, primaryNav } from "@/lib/site";
import { LogoMark } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="relative border-t bg-ink-2/60">
      <div className="container-x py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <LogoMark className="h-9 w-9" />
              <span className="text-sm font-semibold tracking-[0.16em]">{company.name}</span>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-mute">
              {company.tagline} A {company.legalForm.toLowerCase()} registered in {company.location}.
            </p>
            <a
              href={`mailto:${company.email}`}
              className="mt-6 inline-flex items-center gap-2 font-mono text-xs tracking-wider text-accent-2 hover:underline"
            >
              {company.email}
            </a>
            <address className="mt-6 space-y-1 text-xs not-italic leading-relaxed text-mute">
              <p>{company.registeredOffice.line1}</p>
              <p>
                {company.registeredOffice.city}, {company.registeredOffice.state}{" "}
                {company.registeredOffice.postalCode}
              </p>
              <p className="pt-2 font-mono tracking-wide">
                LLPIN {company.llpin} · PAN {company.pan} · TAN {company.tan}
              </p>
            </address>
          </div>

          <div>
            <h2 className="eyebrow">Navigate</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-mute transition-colors hover:text-paper">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className="text-mute transition-colors hover:text-paper">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="eyebrow">Research</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {focusAreas.slice(0, 4).map((area) => (
                <li key={area.id}>
                  <Link href="/research" className="text-mute transition-colors hover:text-paper">
                    {area.title.split(" & ")[0]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="eyebrow">Contact</h2>
            <ul className="mt-5 space-y-3 text-sm text-mute">
              <li>
                <a href={`mailto:${company.email}`} className="hover:text-paper">
                  General enquiries
                </a>
              </li>
              <li>
                <a href={`mailto:${company.researchEmail}`} className="hover:text-paper">
                  Research desk
                </a>
              </li>
              <li>
                <Link href="/contact" className="hover:text-paper">
                  Founder submissions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="hairline my-10" />

        <div className="flex flex-col gap-4 text-xs text-mute sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <p className="max-w-xl leading-relaxed">
            Published content is general research commentary and is not investment advice or an offer
            to buy or sell securities.
          </p>
        </div>
      </div>
    </footer>
  );
}
