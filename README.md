# TRUSTTRIP

**Know the reality before you go.** A premium discovery demo for stays in the Tashkent region, built around dated visitor evidence, facility-level statuses, and a cautious advertised-vs-reality comparison.

> **Demo preview.** All venues, prices, contacts, reports, evidence, and photos are illustrative sample data. Nothing here is live verification, a booking service, or a finding of misconduct. Venues are fictional; destination photography is credited on `/credits`.

---

## Quick start

Requires **Node.js 22+** and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). No API keys, environment variables, database, or account are needed.

Production check:

```bash
npm run build
npm start
```

Quality gates:

```bash
npm run typecheck
npm run lint
npm test
# or all three
npm run check
```

---

## Deploying

The repository is ready to deploy as a standard Next.js 16 app. No environment
variables, database, or external service are required for the demo.

**Vercel** (recommended):

1. Push the repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the detected **Next.js** preset. Build command `npm run build`, output handled
   automatically by Next.js. Node.js 22+ is enforced through `package.json` engines.
4. Deploy. The first build also generates every destination page.

Any Node 22+ host works with `npm ci && npm run build && npm start`.

The demo reads no secrets at build time. `.env.example` documents the optional
Supabase variables; if you leave them unset, the app stays in local demo mode with a
`localStorage`-backed report and venue store. Do not commit real keys.

---

## What is in the demo

| Route | What it shows |
| --- | --- |
| `/` | Explore catalogue: URL-driven search and filters by zone, trip type, price band, facility, evidence state, and sort, with shareable links |
| `/explore` | Legacy route that redirects to `/` while preserving its query string |
| `/destinations/[id]` | Full stay file: gallery, evidence summary, facility claim list with dated sources, advertised-vs-reality slider, visitor reports, venue contact panel, practical notes |
| `/report` | Three-step visit report: destination and date, facility-by-facility findings, rating/notes/photos/consent. Validates inline and saves to this browser |
| `/contributions` | Local report history plus clearly labelled example contributions |
| `/venue` | Venue desk: edit profile and contacts, annotate facility claims, respond to evidence. Persists locally |
| `/trust` | The full method: statuses, sources, visual-comparison guardrails, limits, and what the demo will not claim |
| `/credits` | Photography, font, icon, and data attribution |

Other states include a global loading skeleton, route-level loading UI, a not-found page, and an error boundary.

### Demo interactions worth trying

- Search “Charvak” on the home page; results narrow as you submit the search.
- Combine a zone, trip type, facility, and evidence state; the filters live in the URL so the view is shareable. Typed search text is kept when you tap a filter chip.
- On a destination page, open a facility row to read its dated evidence, then drag the advertised-vs-reality divider.
- Press **Run demo check** on a comparison to exercise the visual-analysis API route (no external model or key involved).
- Submit a report on `/report`, then see it appear on the destination page and in `/contributions`.
- Open `/venue`, edit a profile or reply to evidence, and reload: changes stay in `localStorage`.

---

## The evidence model

Each facility claim has one of five statuses:

| Status | Meaning |
| --- | --- |
| **Confirmed** | Recent evidence matches the claim. |
| **Contradicted** | Recent evidence disagrees with the claim. This is not a fraud finding. |
| **Outdated** | The last useful evidence is more than 18 months old. |
| **Unknown** | Not enough recent evidence either way. |
| **Conflicted** | Recent sources disagree with each other. |

Every evidence record carries a source kind (visitor, venue, inspection, official, partner), a date, a source label/detail, a confidence level, and a note. A status describes the **evidence**, not the character of a venue.

The visual comparison is deliberately cautious:

- it shows possible differences with **low or medium confidence**;
- angles, seasons, editing, and renovations are named as alternative explanations;
- a safety guard rejects certainty and misconduct language such as “proves”, “fraud”, “scam”, or “fake”;
- the demo provider uses curated signals and does **not** inspect pixels or call an external AI service.

---

## Demo data and local storage

Eight fictional venues are placed at real Tashkent-region destinations: Charvak, Chimgan, Beldersay, Amirsoy, Yangiabad, Sukok, Aktash, and Gulkam.

- Catalogue data lives in `src/lib/data/`.
- Demo “today” is fixed at **1 December 2026** (`DEMO_TODAY`) so relative dates stay stable.
- Submitted reports and venue-desk edits are stored in the browser:
  - `trusttrip.contributions.v1`
  - `trusttrip.venue-overrides.v1`
- `/contributions` can clear local reports. `/venue` can clear one venue or all demo edits.
- No report or venue edit is sent to a server.
- Uploaded photos are compressed in the browser and stored locally with the report. In a real product they would need malware scanning, moderation, and a retention policy.

Fictional contact details deliberately use `example.com`, `.demo` domains, and `+998 90 000 00 0X` numbers.

---

## Stack and architecture

- **Next.js 16.5** App Router, React 19, TypeScript
- **Tailwind CSS 4** with a custom paper/ink/lake/sun design system
- **Lucide** icons
- Local **Newsreader** and **Plus Jakarta Sans** variable fonts (no runtime font request)
- **Zod** validation, **React Hook Form** for the report flow
- **Vitest**, Testing Library, and jsdom for tests
- Optional **Supabase** wiring for a future live mode

```text
src/
  app/
    page.tsx                  explore catalogue (home)
    explore/                  legacy redirect to home
    destinations/[id]/        destination evidence file
    report/                   visit report flow
    contributions/            local contribution history
    venue/                    venue desk
    trust/                    methodology
    credits/                  attribution
    api/visual-analysis/      demo visual-analysis route
  components/
    destination/              shared comparison, cards, map, visual signals
    destinations/             destination-page gallery, claims, reports, contact
    home/                     legacy hero search (unused by the current home)
    site/                     header, footer, demo banner, logo
    ui/                       buttons, badges, skeletons, status/source primitives
  lib/
    data/                     curated demo catalogue
    ai/visual-diff.ts         provider interface + safety guard
    demo-store.ts             localStorage-backed demo store
    evidence.ts               status/count/timeline helpers
    filters.ts                parsing, filtering, sorting, URL round-trip
    format.ts                 dates, prices, class names
    taxonomy.ts               status/source/zone/trip/price metadata
    types.ts                  domain types
    validation.ts             Zod schemas
    supabase/                 optional client/server/repository boundary
supabase/schema.sql           optional live-mode schema + RLS policies
```

Server pages that read `searchParams` or `params` are wrapped in `Suspense` for Next’s cache-components mode. Images are local (`public/images`) so the demo works offline after install.

---

## Testing

```bash
npm test          # single run
npm run test:watch
```

The suite covers:

- filter parsing, URL round-tripping, filtering, sorting, and helpers;
- status counts, coverage, evidence timelines, stale-evidence rules, and summaries;
- report and venue-profile validation, including future dates and malformed input;
- the visual-analysis safety guard and the no-API-key demo provider;
- local contribution/venue persistence, merging, and clearing;
- a full report-form flow that saves a report and confirms it locally.

---

## Optional Supabase live mode

The demo never requires Supabase. The integration boundary is prepared in `src/lib/supabase/`:

- `config.ts` reads `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`, returning `null` when absent.
- `client.ts` and `server.ts` create clients only when configured.
- `repository.ts` shows a server-side report insert with `pending_review` status.

To prototype live mode:

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the SQL editor (or via the Supabase CLI).
3. Copy `.env.example` to `.env.local` and fill in the project URL and **anon** key.
4. Restart `npm run dev`.
5. Wire the repository boundary into the report action you want to test.

Security notes:

- Row-level security is enabled in the schema. Public reads are limited to published catalogue/evidence rows; public inserts are limited to pending reports.
- Venue writes are intentionally left to a trusted server/service role after authentication and review.
- Never expose a service-role key in a `NEXT_PUBLIC_` variable.
- A production system needs authentication, rate limiting, moderation, audit logs, appeals, and photo scanning — none of which this demo implements.

---

## Accessibility and responsive behaviour

- Skip link, semantic landmarks, keyboard-operable search suggestions, labelled form fields, inline errors, and visible focus styles.
- The mobile menu is a focus-trapped dialog with Escape-to-close and `inert` when closed.
- Status is never conveyed by colour alone; every status includes an icon and text label.
- Comparison sliders and facility disclosures are keyboard operable and labelled.
- Layouts are tuned for small phones through wide desktop, with reduced-motion support.

---

## Photography, fonts, and licences

See `/credits` for the full list. Destination photography is from Wikimedia Commons contributors under **CC BY-SA 4.0**. Stay interiors and illustrative visitor photos are from **Unsplash** under the Unsplash licence. Fonts are self-hosted under the SIL Open Font License; icons are Lucide (ISC).

Images illustrate the region and the product idea. They are **not** photographs of the fictional venues, and a demo visitor photo is not evidence about any real property.

---

## Known limitations

- No live verification, authentication, booking, payments, or server persistence in demo mode.
- Reports and venue edits are per-browser and can be cleared by browser storage settings.
- Visual analysis is a deterministic demo, not a trained model.
- The map is illustrative and not to scale.
- All venue identities, contacts, and prices are fictional sample data.
