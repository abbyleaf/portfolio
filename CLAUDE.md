@AGENTS.md

# Portfolio site

Personal portfolio: editorial, sticker-and-stamp, craft-forward. Next.js App Router, Tailwind v4, MDX case studies.

## Commands

- `npm run dev` — dev server (Turbopack)
- `npm run build` — production build
- `npm run lint` — ESLint

## File layout

- `app/` — routes and layouts only
- `app/globals.css` — Tailwind import and the single `@theme` block (all design tokens)
- `components/` — React components (layout, stickers, stamps, MDX building blocks)
- `content/case-studies/*.mdx` — case study content, one file per study
- `proxy.ts` — coming-soon gate for the live site (switch: `content/site.ts`, see "Coming-soon mode")
- `lib/` — shared helpers (`lib/case-studies.ts` decides whether a case study is visible)
- `mdx-components.tsx` — maps MDX elements and custom components to `components/`
- `public/` — static assets
  - `public/icons/` — favicons: `favicon.svg` (the A monogram, exactly as exported: never crop it), `favicon.ico` (16, 32 and 48px) and `apple-icon.png` (180px), wired in `app/layout.tsx`. `proxy.ts` leaves `/icons/` reachable in coming-soon mode.

## Design tokens

Source: the Figma file "Case Studies" (`4RCJgEA6vqGzYE5reqImGC`). Tokens are defined **once**, in the `@theme` block in `app/globals.css`. Nothing else defines colours, type or spacing.

**Rule: components use token utilities (`bg-surface-canvas`, `text-text-body`, `shadow-sticker`), never hardcoded hex, rgb or arbitrary values (`bg-[#f0ebe5]`).** If a value is missing, add a token to `@theme` first, then use it. Do not name a token after its hex.

### Reading the tokens

The values live in `app/globals.css`; read them there, not here. Naming follows Figma with `/` turned into `-`, so Tailwind utilities double up (`text-text-body`, `bg-surface-canvas`).

- **Colour:** palette tokens (`grey-900`, `red-200`, ...) hold raw values. Semantic tokens (`surface-*`, `text-*`, `border-*`) reference them. Prefer semantic tokens in components.
- **Opacity:** use Tailwind opacity modifiers on colour tokens, never alpha tokens. `border-subtle` is the one semantic alias for ink at 14%; for any other tint, use a modifier such as `bg-grey-10/10`.
- **Type:** `text-*` size tokens carry size, line-height, tracking and weight (`text-heading-fraunces-xl`). Pair with `font-heading`, `font-sans` or `font-mono`. Italic display text adds `italic`.
- **Spacing:** use the `item-*` tokens (`p-item-16`, `gap-item-9`), not Tailwind's default numeric scale.
- **Shape:** `rounded-pill`, `shadow-sticker` (hard offset, no blur), `shadow-image`. Strokes are `--stroke-hairline` (1px) and `--stroke-sticker` (3px); use them as `border-(length:--stroke-sticker)`.
- **Contrast:** grey small text is split by background. Use `text-sub-headers` (grey/400) on `surface-primary` and `text-sub-headers-on-canvas` (grey/500) on `surface-canvas` panels; grey/400 is only 4.1:1 on canvas. `text-accent-cool` is `azure-55` (#2e66ed): 4.7:1 on `surface-primary`, 4.2:1 on `surface-canvas`, so use it only for large text or on `surface-primary`. Avoid `text-muted` on `surface-accent-warm` (4.3:1). On `surface-accent-cool` (`azure-55`), `text-on-inverted` is 4.2:1, so use it only for large or bold text, and use white for body-size text (5.0:1).
- Never use pure black (`#000`). Do not use the unmerged near-duplicate colours (`red-37`, `grey-93-2`) until they are resolved in Figma.

## Aesthetic

Editorial, sticker-and-stamp, craft-forward. It must not read as a generic portfolio template.

- **Paper and print.** Warm off-white canvas, visible grid and rules, grain or paper texture, ink-dark text. No pure `#000` or cool greys.
- **Die-cut stickers.** Thick outlines, slight rotation (a few degrees, varied per element), hard offset shadow with no blur. Rotation values belong in tokens or a small shared set, not scattered magic numbers.
- **Stamps.** Space Mono or uppercase Inter labels in bordered badges for metadata (year, role, tools).
- **Playful motion.** Peel, wiggle or stamp-down on hover or entry. Every animation must respect `prefers-reduced-motion`. Motion adds delight and never carries information.
- **Guardrails against template look.** No hero-plus-three-card-grid layouts. No stock gradients, glassmorphism or generic drop shadows with blur. No centred-everything stacks. No interchangeable placeholder icons. Vary layout between case studies, and make the grid asymmetric on purpose.

## Technical rules

- **Fonts:** `next/font` only (`next/font/google` for Fraunces, Inter and Space Mono). Use `variable` and `display: 'swap'`, expose each as a CSS variable, and map them in `@theme`. No `<link>` tags or CSS `@import` for fonts.
- **Images:** `next/image` only, never a raw `<img>`, with one exception: animated SVGs (`MapFigure`) use `<picture>` and `<img>`, because `next/image` does not optimise SVGs. Always set `alt`, plus `width` and `height` or `fill` with a sized parent. Give `fill` images a `sizes` prop. In this version `priority` is replaced by `preload` (`onLoadingComplete` is deprecated). Check `node_modules/next/dist/docs/01-app/03-api-reference/02-components/image.md`.
- **Case study content:** lives in `content/case-studies/*.mdx` and never in layout or component code. Layout code renders it. Use `@next/mdx` with `mdx-components.tsx` (required for App Router). Load a study with `await import(`@/content/case-studies/${slug}.mdx`)` in a dynamic route with `generateStaticParams`, calling `notFound()` for unknown slugs. Do not export `dynamicParams`: it is incompatible with `cacheComponents`, which this project enables.
- **Frontmatter:** `@next/mdx` does not parse it by default. Add `remark-frontmatter` and `remark-mdx-frontmatter`. With Turbopack, remark and rehype plugins must be passed by string name with serialisable options. See `node_modules/next/dist/docs/01-app/02-guides/mdx.md`.
- **Next.js config:** the project uses `next.config.ts`. Add `pageExtensions` for `md` and `mdx` when setting up MDX.

## Accessibility

- Text and UI contrast meets WCAG AA. Check text on the pastel accent surfaces and stickers, not just on the canvas.
- Meaningful images have descriptive `alt`. Decorative stickers and stamps use `alt=""` or `aria-hidden`.
- Visible focus states on everything interactive. Links and buttons get the blue ring; a text field (`input:focus-visible` in globals.css) gets a second 1px ink line against its border instead. Rotated or overlapping stickers must not hide the focus ring or break tab order.
- Use semantic headings in order. MDX content maps to real `h1`–`h3`, `figure` and `figcaption`.
- Honour `prefers-reduced-motion`.

## Draft case studies

Case studies are hidden or shown by **content and an environment variable, never by branch**. The code is identical on `test`, `staging` and `main`, so branches never differ just to hide work.

- Every `content/case-studies/*.mdx` has `status: draft` or `status: published` in its frontmatter.
- `published` studies always show their real link and page, on every branch.
- `draft` studies show their real link and page only when the env var `SHOW_DRAFTS` is `"true"`. Otherwise the card shows the "Coming soon" design with no link and `/case-studies/<slug>` returns 404.
- `SHOW_DRAFTS=true` is set in Vercel for the `test` branch only. `staging` and `main` leave it unset, so drafts stay hidden there.
- A study with no MDX file is always "Coming soon".
- Never hide or reveal a study by editing a card, deleting a link or changing branches. To publish one, change its frontmatter to `status: published`. To hide one, set it back to `draft`.
- Cards read this through `lib/case-studies.ts` and `components/CaseStudyList.tsx`. Do not set `comingSoon` in `content/home.ts` or `content/work.ts`: it is derived.
- To see drafts locally, run `SHOW_DRAFTS=true npm run dev`, or put `SHOW_DRAFTS=true` in `.env.local` (git-ignored).

## Case study pages

A full case study is one MDX file in `content/case-studies/`; `components/CaseStudyLayout.tsx` draws the page around it. Files with only `title` and `status` stay plain stubs.

- Frontmatter drives the page chrome: `title`, `status`, `number`, `badges`, `category`, `summary`, `hero`, `platform`, `timeline`, `role`, `team`, `contribution`, `responsibilities`, `facts` (replaces platform/timeline/role with a custom list of label/value pairs), `toc` (each `id` must match a `<Section id>`), `lockedFrom` (the `id` of the first `toc` entry inside `<Locked>`, see "Case study password") and `next` (slug of the following study). The type is `CaseStudyMeta` in `lib/case-studies.ts`.
- The body uses the blocks in `components/CaseStudyBlocks.tsx`, mapped in `mdx-components.tsx`: `Section`, `Locked` (wraps the part that needs the password), `Subhead`, `Figure` (set `scroll` for wide diagrams), `Pair`, `Stats`/`Stat`, `Quote`/`Mark`, `ServiceCompare`, `Showcase` (each phone screen is an image or a looping `video`; clips in one showcase play in sync), `VideoFigure` (a captioned panel around one looping screen recording), `ScreenCompare` (two captioned panels, each holding a phone screen that hangs off the bottom), `ImageFigure` (a captioned panel around a wide transparent diagram that scales to fit; `bleed` for a picture that has its own canvas background; `framed` for a screenshot with rounded corners and the image shadow), `Shot` (a picture in a 300px frame with a mono caption below), `ImageText` (a 440×400 picture panel with a titled note beside it), `MapFigure` (a framed map: `animated` is an SVG with its own animation, `still` the same map without it for reduced motion). Do not import them in the MDX.
- Pictures go in `public/images/case-studies/<slug>/`, exported from Figma at 2x. Every `Figure` needs real `alt` text. `Figure` and `ImageFigure` pictures open in a lightbox (`components/ZoomImage.tsx`, built on `yet-another-react-lightbox`) showing the full-size file with zoom, so export diagrams large. Looping clips go in `public/videos/case-studies/<slug>/`; they show pause and replay buttons on hover.
- Link a study only through `isCaseStudyVisible` (draft rules above), including the next-study links and the footer.
- Dev only: after changing `@theme` tokens or the media blocks in `app/globals.css`, restart `npm run dev` (clear `.next`), or the page keeps the old values.

## Case study password

One password unlocks every case study. Visitors without it see the title, tags, facts, hero image and Overview, then a password box in place of the rest.

- The password is `CASE_STUDY_PASSWORD`. Set it in `.env.local` (git-ignored) and in Vercel (Production, Preview and Development). Never write it in code or content. With it unset, nobody can unlock.
- `proxy.ts` checks the `case-study-access` cookie on `/case-studies/<slug>`. Without it the visitor gets `/case-studies/<slug>/locked`, which renders the study with `<Locked>` swapped for the gate. The cookie is an HMAC of a fixed phrase keyed with the password (`lib/case-access.ts`), lasts 15 days, and changing the password signs everyone out. The check happens in the server action `app/case-studies/actions.ts`.
- In a study's MDX, wrap everything to hide in `<Locked>…</Locked>` (it can start anywhere, even mid-section) and set `lockedFrom` in the frontmatter to the `id` of the first hidden `toc` entry. The rail then shows the hidden entries under one "Locked" divider with a single lock icon (no icon per entry); each is plain text that does nothing on hover or click (a link to a hidden section from elsewhere still lands on the password box), and links to hidden sections land on the box. A study with no `<Locked>` block shows only its hero and the box. In development a warning appears if `lockedFrom` and `<Locked>` disagree.
- On the locked page, `Locked` is `components/LockedGate.tsx`, a **server** component that ignores its children. Never pass the hidden children to a client component such as `PasswordGate`: they would be sent to the browser.
- Pictures there are served as they are (`ZoomImage` sets `unoptimized`), because Next's image optimiser fetches the file without the visitor's cookie and the proxy would 404 it; so save them as WebP at full size. Files in `public/images/case-studies/<slug>/locked/` and `public/videos/case-studies/<slug>/locked/` return 404 without the cookie, including through `/_next/image`. Every other file is public: put anything hidden-only there.

## Coming-soon mode

While the portfolio is unfinished, the live site (abigailyeap.com) can show only `app/coming-soon/page.tsx`. It is a switch in code, **never a branch difference**: `test`, `staging` and `main` hold identical code.

- The switch is `comingSoonOnLiveSite` in `content/site.ts`. `true` means the live site shows the coming-soon page. `false` means it shows the full site.
- `proxy.ts` applies it only when Vercel's `VERCEL_ENV` is `production`, so `test` and `staging` always keep the full site.
- While on, every page on the live site shows the coming-soon page, and `/images`, `/videos`, `/resume.pdf` and `/_next/image` return 404.
- When the user says **"activate coming soon"**, set `comingSoonOnLiveSite` to `true`. When they say **"deactivate coming soon"**, set it to `false`. Commit it like any change (do not push until asked), then tell the user it goes live only after "push to test", "push to staging" and "push to production" as they choose. If they asked for it to go live now, follow the "Push to production" steps below, and in the changes list say whether the live site is going to coming soon or back to the full site.
- Never delete `proxy.ts` or edit pages to turn it on or off.
- `COMING_SOON=true` forces it on anywhere, e.g. `COMING_SOON=true npm run dev` to preview it locally. The page is also always reachable at `/coming-soon`.
- The page uses no images, so nothing unfinished is exposed. Keep it that way, and keep it in the portfolio style (tokens, stickers, rulers) like every other page.

## Deployment workflow

Branches and links:
- `test` → test.abigailyeap.com (all work happens here)
- `staging` → staging.abigailyeap.com (for checking before release)
- `main` → abigailyeap.com (production; protected on GitHub, pull requests only)
- `old-site` is an archive of the previous HTML site. Never modify, merge, or delete it.

Default behaviour:
- Always work on the `test` branch. At the start of every session, check the current branch and switch to `test` if needed.
- **Never publish on your own.** Every push to GitHub starts a Vercel deployment, and Vercel's free plan allows only 100 a day. Commit changes locally as you go (a commit publishes nothing), and leave them there.
- Push to `test` only when the user says **"push to test"**. Push to `staging` only when they say **"push to staging"**. Release to production only when they say **"push to production"**. Saying "commit" alone, or finishing a change, never means push. Do not retry or queue a push the user has not asked for.
- When you finish a change, say whether it is committed only, and how many commits are waiting to be pushed to `test`.
- Never push to, merge into, or open pull requests against `staging` or `main` unless the user says "push to staging" or "push to production".

"Push to staging":
1. Run build and lint. Stop and tell the user if either fails.
2. Show a short list of what changed since `staging` was last updated, and wait for the user's OK. List any case studies whose `status` changed from `draft` to `published`, so the user can confirm before they go public.
3. Merge `test` into `staging`, push `staging`, then switch back to `test`.

"Push to production":
1. Run build and lint. Stop and tell the user if either fails.
2. If `test` has changes that `staging` doesn't, ask the user whether to release everything on `test`, or only what's already on `staging`.
3. Show a short list of what will change on the live site, and wait for the user's OK. List any case studies whose `status` changed from `draft` to `published`, so the user can confirm before they go public.
4. Open a pull request from the chosen branch into `main` with `gh`, and merge it with a merge commit (`gh pr merge --merge`, never squash).
5. Pull `main`, merge `main` into `staging` and `test` so all three branches match, push both, then switch back to `test`.
6. Tell the user it's done. abigailyeap.com and staging.abigailyeap.com both update within a couple of minutes.
