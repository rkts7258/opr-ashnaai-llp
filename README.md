# OPR ASHNAAI LLP — website

Marketing site for **OPR ASHNAAI LLP**, a partnership that does research and investment in
applied artificial intelligence.

Built with Next.js 15 (App Router), React 19, TypeScript (`strict`), Tailwind CSS v4 and
`motion` for scroll reveals. Tests run on Vitest + Testing Library.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run type-check # tsc --noEmit
npm test           # vitest run
```

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Hero, thesis (`#approach`), focus areas, process, contact CTA |
| `/research` | Filterable research notes, research programme, research integrity |
| `/about` | Research desk vs. investment desk, operating principles, positioning |
| `/contact` | Validated enquiry form, direct contacts, FAQ |
| `POST /api/contact` | Server-side validation of the enquiry form (`200` / `422` / `400`) |

## Structure

```
src/
  app/                  App Router pages, layout, metadata, JSON-LD, icon
  components/           Header, footer, canvas hero, counters, filterable notes,
                        FAQ accordion, validated contact form, scroll reveal
  lib/site.ts           Single source of truth for all site copy and content
  lib/contact.ts        Shared client/server contact validation
tests/                  Validation, content integrity, component and API tests
```

## Editing content

All copy lives in `src/lib/site.ts` (`company`, `primaryNav`, `focusAreas`, `thesisPillars`,
`processSteps`, `researchStudies`, `governance`, `faqs`). Change it there and the home, research,
about and contact pages update together. Validation limits live in `src/lib/contact.ts`.

## Before going live

- **Contact details are placeholders.** `hello@oprashnaai.com`, `research@oprashnaai.com` and the
  `oprashnaai.com` domain are assumed, not verified. Update them in `src/lib/site.ts`.
- **The contact form does not send email yet.** `POST /api/contact` validates the payload and
  returns `200`; wire a mail provider (Resend, SES, a CRM webhook) into
  `src/app/api/contact/route.ts` and add spam protection (rate limit + honeypot or captcha).
- Company facts (`founded: "2025"`, India base) are editable placeholders.
- `next/font/google` downloads Geist at build time — the build needs network access once.

## Accessibility & motion

- Semantic landmarks, skip link, visible focus rings, labelled form fields with inline errors.
- All animation is disabled under `prefers-reduced-motion`; the hero canvas pauses off-screen and
  cleans up its listeners and animation frame on unmount.
