<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project conventions

This is the marketing + enquiry site for an organic dragon fruit farm.

- **All editable content lives in `src/data/`.** Never hardcode farm details,
  copy lists, products, FAQs or images in a component — add them to the data
  layer so the owner can change them in one place.
- **Placeholders are marked `PLACEHOLDER`** and listed in the README. Keep them
  obviously fake rather than inventing plausible business details.
- **Two claims are deliberately restrained:** "organic farming practices" never
  "certified organic", and no health/medical claims about the fruit. Do not
  strengthen either without evidence from the owner.
- **`src/data/testimonials.ts` is sample content.** Never present invented
  reviews as real.
- **Forms** validate with Zod (`src/lib/schemas.ts`) and submit through
  `submitEnquiry()` (`src/lib/enquiries.ts`). With no endpoint configured the UI
  states that nothing was sent — don't remove that notice.
- **`cn()` is configured** with the custom theme scales in `src/lib/utils.ts`.
  Adding a `--text-*`, `--radius-*` or `--shadow-*` token to `globals.css` means
  registering it there too, or tailwind-merge will silently drop the class.

- **Verify with `npm run validate`** (typecheck + lint + format + unit tests)
  before considering a change done. `npm run test:e2e` for route behaviour.
- **Server Components by default.** `"use client"` only for state, effects or
  browser APIs.
- **Never read `process.env`.** Import `env` from `@/env`; ESLint enforces it.
  Add new variables to the schema in `src/env.ts` _and_ `.env.example`.
- **Data access goes in `src/server/`** with `import "server-only"` at the top.
  Its tests need `// @vitest-environment node`.
- **Class names go through `cn()`** so callers can override Tailwind utilities.
- **Links styled as buttons** use `buttonVariants({...})` on the `<a>`/`<Link>`;
  never nest an anchor inside `<button>`.
- **Design tokens live in `src/app/globals.css`.** Use the semantic utilities
  (`bg-card`, `text-muted-foreground`, …) rather than raw palette colors, so
  light and dark stay in sync.
- **`src/proxy.ts`** is this Next version's rename of `middleware.ts`.
