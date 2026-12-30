# smart-marketing - Agent Instructions

<!--
Keep this file under ~150 lines. It is always loaded for this repo.
Only repo-specific facts belong here: universal rules live in ~/.config/opencode/AGENTS.md.
Deep reference goes in docs/ and is linked below with one line per file.
-->

## What this is

happyhunterdigital's marketing site and client dashboard: landing page, login/onboarding and dashboard tools (CRM, Google Maps scraper, WhatsApp, jobs, billing). One deployable app, `apps/web/`, exported as a static site to Firebase Hosting target `smart-marketing` on project `happy-hunter-systems`; `functions/` is secondary.

## Stack

- Next.js 15.4.6 (Pages Router), React, static export (`output: 'export'`, `images.unoptimized: true`) to `apps/web/out/`
- Tailwind CSS 4 (`@import "tailwindcss"` + `@tailwindcss/postcss`), no `tailwind.config.js`
- Firebase Auth/Firestore, Stripe; Cloud Functions (`functions/`, TypeScript) for chat, WhatsApp, audit and CRM relay
- Node 24 in CI; npm with `apps/web/package-lock.json` (not Bun)

## Commands

| Task | Command |
|---|---|
| Install | `cd apps/web && npm ci` |
| Dev | `cd apps/web && npm run dev` |
| Build | `cd apps/web && npm ci && npm run build` |
| Lint | `cd apps/web && npm run lint` |
| Typecheck | none separate - Next lint/build only; do not invent scripts |
| Test | none - verification is the web build plus a manual `out/` check |
| Functions | `cd functions && npm run build` (not needed to verify the landing) |
| **Verify (required before done)** | `cd apps/web && npm run build` (succeeds without `.env.local` because of the build-only Firebase fallbacks) |
| Consent audit | `node scripts/consent-audit.mjs` when touching scripts, analytics or the banner (runs in CI) |

## Folder map

- `apps/web/pages/` - Pages Router routes (`index`, `login`, `onboarding/`, `dashboard/*`, `privacy`, `terms`) and `api/` routes (`checkout`, `scrape-gmaps`, `webhook`).
- `apps/web/components/` - React components; `onboarding/` holds `RolePickerStep.tsx` and role types.
- `apps/web/lib/` - Firebase config (`lib/firebase/config.ts`), helpers.
- `apps/web/styles/globals.css` - Tailwind import, fonts and brand CSS variables.
- `apps/web/public/` - static assets.
- `functions/src/` - Cloud Functions: chat, WhatsApp bot/flow/service, audit, CRM relay, `deepseekService`, `kgmidService`.
- `scripts/consent-audit.mjs`, `.github/workflows/{deploy,consent-audit}.yml`, `firebase.json`, `firestore.rules`, `.firebaserc`.
- `skills/` - repo-local skills (content-engine, CRM, scraper, WhatsApp and others); check before starting related work.

## Invariants (never break)

- **Brand is law (`BRAND.md`).** One canvas (`#050505` bg, `#0a0a0a` cards, `rgba(255,255,255,0.05)` hairlines) and one signal (amber `#f59e0b`/`#fbbf24`). A second hue (purple/indigo/blue) is a bug; only semantic exceptions (`#25D366` WhatsApp green, `#22c55e`/`#ef4444` status) are allowed. Type: CalSans/Clash Display/Syne display, Inter body, JetBrains Mono labels. Double-bezel components (`p-1.5 rounded-[2rem]` outer, inner `rounded-[calc(2rem-0.375rem)]`), amber glow, macro whitespace (`py-24`-`40`), `pointer-events-none` fixed glows only. Images are Cloudinary - never reintroduce `picsum.photos`. Keep the inline single-word `happyhunterdigital` lockup with the `Smart Marketing` sub-line; do not stack happy/hunter.
- **Deploy project is `happy-hunter-systems`.** Never target `smart-marketing-81602` (inaccessible; old deploys 401/403). CI deploy split is intentional: `hosting:smart-marketing,firestore:rules` blocking, `functions` with `continue-on-error: true`. Do not make functions blocking or change the project.
- **Firebase build-only fallbacks in `apps/web/lib/firebase/config.ts` are required.** They let CI and local builds succeed without `.env.local` during static export; never remove them or add a build-time env requirement.
- **`apps/web/out` is generated** and gitignored. Never edit `out/` by hand; rebuild instead.
- **Pages Router, not App Router.** Keep new pages in `apps/web/pages/`.
- **No GitHub links in the UI.** `pages/index.tsx`, `components/DashboardLayout.tsx`, `dashboard/index.tsx` and `dashboard/crm.tsx` must contain zero `https://github.com` anchors - removed by owner request.
- **Breakpoints are internal.** Use CSS media queries for the 480/768/834/1024/1440px specs; do not re-add the removed public `breakpoints-grid` section. Prefer air, hairline dividers and asymmetric editorial grids over dense 3-equal-card rows.
- **Tailwind import order:** `@import "tailwindcss"` stays first in `styles/globals.css`; brand variables come after it.
- **Firestore rules:** `users/{uid}` stays `hasOnly(['gmapsQuota','freeAuditsUsed','plan','displayName','email','photoURL','role'])`; rule changes need `firebase deploy --only firestore:rules` via the workflow.
- Consent: optional scripts only load after Accept via the first-party helper (`hasConsent()` / `HHConsent`); update `CONSENT.md` and keep the consent audit green.

## Never do

- Do not commit `.env.local` or `functions/.env` (both gitignored; CI writes them from secrets).
- Do not downgrade Node 24 to silence the `superstatic`/`firebase-tools@13` engine warning - it is non-blocking.
- Do not run `bun install` or switch lockfiles; use `npm ci` in `apps/web` to match CI.
- Do not add a second hue, reintroduce dense bento grids or drop macro whitespace; `BRAND.md` wins over generic taste.
- Do not add a tracker tag directly in `_document.tsx`, `_app.tsx` or a module that runs on page load.

## Deep reference

- `BRAND.md` - brand law: palette, type, components, whitespace, lockup.
- `CONSENT.md` - consent storage keys, helper usage and audit contract.
- `.github/workflows/deploy.yml` - executable CI truth: env writing, npm ci, build, deploy split.
- `.github/workflows/consent-audit.yml` + `scripts/consent-audit.mjs` - tracker-before-Accept audit.
- `firebase.json`, `firestore.rules`, `.firebaserc` - deploy surface and targets.
- `apps/web/next.config.js`, `postcss.config.js`, `styles/globals.css` - toolchain and Tailwind setup.
- `functions/src/` - Cloud Functions; `functions/package.json` scripts.

## Verification notes

- No local test suite. Run `cd apps/web && npm run build` and quote its real output; check `apps/web/out/` for the built pages. For CI status: `gh run list --repo happyhunterdigital/smart-marketing`.
- If build cannot run in this environment, say exactly why.
