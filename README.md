# Dragon Fruit Farm — website

A production-grade marketing and enquiry site for an organic dragon fruit farm,
built on Next.js 16 (App Router, `src/app`), TypeScript in strict mode and
Tailwind CSS v4.

Seven public pages, four validated enquiry forms, a full test pipeline and a
single-file content layer designed so the farm's details can be swapped without
touching a component.

---

## ⚠️ Replace these before you go live

Everything below is a clearly-marked placeholder. Search the repo for
`PLACEHOLDER` to find them all.

| What                                               | Where                                                                                       |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Tagline and description                            | `src/data/farm.ts` — `FARM_TAGLINE`, `FARM_DESCRIPTION` (the farm name is set: **ShivLax**) |
| Phone, WhatsApp number, email, address, Maps links | `src/data/farm.ts` — `farmContact`                                                          |
| Opening hours and visit timings                    | `src/data/farm.ts` — `farmHours`                                                            |
| Instagram / Facebook / YouTube URLs                | `src/data/farm.ts` — `socialLinks`                                                          |
| **Flip once contact details are real**             | `src/data/farm.ts` — `HAS_VERIFIED_CONTACT_DETAILS` (gates LocalBusiness structured data)   |
| Prices                                             | `src/data/products.ts` — `pricePerKg` (`null` renders "Price on request")                   |
| Which varieties are in season                      | `src/data/availability.ts`                                                                  |
| Harvest window and peak weeks                      | `src/data/availability.ts` — `harvestSeason`                                                |
| Delivery areas, plant/sapling sales                | `src/data/faqs.ts` — two answers are marked PLACEHOLDER                                     |
| **Customer testimonials**                          | `src/data/testimonials.ts` — sample text only; see the warning in that file                 |
| The farm's own story                               | `src/app/our-farm/page.tsx` — the "Why we planted a cactus" section                         |
| Privacy policy & terms                             | `src/app/privacy/page.tsx`, `src/app/terms/page.tsx` — templates, not legal advice          |
| All photography                                    | `public/images/` + `src/data/images.ts` (see below)                                         |
| Canonical URL                                      | `NEXT_PUBLIC_APP_URL` in `.env.local`                                                       |

Two things are deliberately conservative and should stay that way unless the
facts change:

- **No certification claims.** The copy says "organic farming practices", never
  "certified organic". `src/components/farming/sustainability.tsx` states
  plainly that the farm holds no certification — update it if that changes.
- **No health claims.** Dragon fruit is described by taste and use, with a note
  on `/dragon-fruit` that nothing on the site is medical advice.

---

## Getting started

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open <http://localhost:3000>.

## Scripts

| Script                                   | What it does                       |
| ---------------------------------------- | ---------------------------------- |
| `npm run dev`                            | Dev server with Turbopack          |
| `npm run build` / `npm run start`        | Production build / serve           |
| `npm run typecheck`                      | `tsc --noEmit`                     |
| `npm run lint` / `npm run format`        | ESLint / Prettier                  |
| `npm run test` / `npm run test:coverage` | Vitest unit + component suite      |
| `npm run test:e2e`                       | Playwright, 4 browser projects     |
| `npm run validate`                       | Everything CI runs except e2e      |
| `npm run images`                         | Regenerate the placeholder artwork |

Playwright needs browsers once: `npx playwright install`.

---

## Pages

| Route                | Purpose                                                                                                                                                                  |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `/`                  | The full story: hero → trust → farm → fruit → benefits → farming → harvest → products → availability → order CTA → visit → gallery → testimonials → FAQ → bulk → contact |
| `/our-farm`          | Farm story, principles, sustainability, harvest                                                                                                                          |
| `/dragon-fruit`      | What it is, the three varieties, how to choose/cut/store                                                                                                                 |
| `/farming`           | The nine-stage season, in detail                                                                                                                                         |
| `/farm-visit`        | The experience, practical info, booking form                                                                                                                             |
| `/order`             | Product cards, availability, how ordering works, order form, bulk enquiry form, FAQ                                                                                      |
| `/contact`           | Contact details, map, contact form                                                                                                                                       |
| `/privacy`, `/terms` | Legal templates (noindex)                                                                                                                                                |

## Project layout

```
src/
  app/                     # Routes, metadata, error/loading boundaries
    order/                 # Order + bulk forms (dynamic: reads ?product=)
    api/health/            # Liveness probe
    robots.ts sitemap.ts manifest.ts opengraph-image.tsx
  components/
    common/                # Reveal, SectionHeading, FarmImage, CtaLink, JsonLd
    layout/                # Header, mobile drawer, footer, floating actions, PageHero
    home/                  # One component per homepage section
    farming/ farm-visit/ order/ contact/
    forms/                 # Accessible field primitives + status panels
    ui/                    # Button, Card
  data/                    # ← all editable content lives here
  hooks/                   # useMounted, useMediaQuery, useEnquiryForm
  lib/                     # cn, http, logger, schemas, enquiries, structured-data
  env.ts                   # Zod-validated environment
  proxy.ts                 # Correlation id (Next 16's `middleware`)
e2e/                       # Playwright specs
scripts/                   # Placeholder artwork generator
```

## Images

`public/images/` currently holds **generated SVG artwork**, not photographs —
brand-toned stand-ins so the layouts read as designed. They are produced by
`scripts/generate-placeholder-images.mjs` (`npm run images`).

To use real photography:

1. Drop your files into `public/images/`.
2. Point `src/data/images.ts` at the new filenames.

Nothing else changes. `FarmImage` skips the Next image optimizer for `.svg`
sources only, so real JPEG/WebP files are optimised automatically. Suggested
sizes: hero 2400×1500, wide 2000×1250, portrait 1200×1600, square 1200×1200.

## Forms and the backend seam

All four forms (order, farm visit, bulk enquiry, contact) validate with Zod on
the client and hand the parsed payload to `submitEnquiry()` in
`src/lib/enquiries.ts`.

No endpoints are configured yet, so submissions are validated, acknowledged, and
the confirmation panel **says plainly that nothing was transmitted**. To connect
a backend, fill in the endpoints:

```ts
// src/lib/enquiries.ts
export const enquiryEndpoints = {
  order: "/api/orders",
  visit: "/api/farm-visits",
  bulk: "/api/bulk-enquiries",
  contact: "/api/contact",
};
```

The forms then POST JSON (`{ kind, ...payload }`), surface real errors, and the
"demo mode" notice disappears on its own. The same Zod schemas in
`src/lib/schemas.ts` can validate the request body server-side — import and
reuse them rather than writing the rules twice.

## SEO

Per-page titles, descriptions, canonicals and Open Graph; a generated OG image;
`sitemap.xml`, `robots.txt` and a web manifest. Structured data covers
Organization, FAQPage and BreadcrumbList.

LocalBusiness is **withheld** until `HAS_VERIFIED_CONTACT_DETAILS` is `true`, so
search engines are never fed the placeholder phone number and address.

`robots.ts` disallows everything unless `NEXT_PUBLIC_APP_ENV=production`, which
keeps preview deployments out of search results.

## Security

`next.config.ts` sends CSP, `X-Frame-Options`, `X-Content-Type-Options`,
`Referrer-Policy` and `Permissions-Policy` on every response;
`poweredByHeader` is off.

`upgrade-insecure-requests` and HSTS are only sent when `NEXT_PUBLIC_APP_URL` is
an `https://` origin. This matters: sending `upgrade-insecure-requests` over
plain HTTP makes Safari rewrite every asset URL to `https://` and render the site
with no CSS, JS or images at all. An e2e test guards this.

The CSP allows `'unsafe-inline'` for scripts because the App Router inlines its
RSC payload. To tighten it to `strict-dynamic` with a per-request nonce, emit the
nonce and CSP from `src/proxy.ts` — note that this opts affected routes out of
static rendering.

## Testing

- **Unit** — Vitest + Testing Library. Coverage is enforced over `src/lib`,
  `src/hooks`, `src/components/ui` and `src/data` (85% statements/lines, 75%
  branches); presentation is covered end-to-end instead.
- **End-to-end** — Playwright across Desktop Chrome, Desktop Firefox, Pixel 7
  and iPhone 14: every page, the mobile drawer, all four forms, the FAQ
  accordion, the gallery lightbox, security headers, structured data, and
  horizontal-overflow checks from 320px to 1920px.

A server-side module can opt into the node environment with
`// @vitest-environment node` at the top of its test file.

## Accessibility

Semantic landmarks, one `h1` per page (asserted in e2e), a skip link, labelled
inputs with `aria-invalid` + `aria-describedby`, focus moved to the first invalid
field on submit, focus restored when the lightbox closes, visible focus rings,
and `prefers-reduced-motion` honoured by every animation.

## Deployment

Any Node host: `npm run build && npm run start`. Set `NEXT_PUBLIC_APP_URL` to
your real `https://` origin.

For containers, `Dockerfile` builds Next.js standalone output into a non-root
Alpine image with a `/api/health` healthcheck:

```bash
docker build -t dragon-fruit --build-arg NEXT_PUBLIC_APP_URL=https://your-domain .
docker run -p 3000:3000 --env-file .env.local dragon-fruit
```

## CI

`.github/workflows/ci.yml` runs typecheck/lint/format/unit tests, a production
build, and the Playwright suite against that build. Husky mirrors it locally:
`pre-commit` runs lint-staged, `pre-push` runs typecheck and unit tests.
