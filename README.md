# Canopy Residences

A concept demo site for **Canopy Residences**, a fictional residential development: forty-two terraced homes under one timber canopy on Ropewalk Quay, in the invented district of Tallow Reach, Port Ressa.

Everything here is made up: the building, the homes, the sizes, the neighbourhood and the places on the map. None of it describes a real property, place or business.

![Desktop preview](public/preview.png)

## What's on the page

- **Hero**: an SVG terraced building with a slatted canopy, drawn in code and animated once on load with GSAP.
- **The building**: a short explainer plus a modal gallery of five SVG drawings (section, elevation, site plan, canopy detail, terrace).
- **Homes**: four layouts in an accessible tablist (arrow keys, Home and End work), each with an illustrative CSS floor plan and a size range.
- **Street level**: workshop units on the ground floor.
- **Neighbourhood**: an illustrated map with pins (`aria-pressed` buttons), a matching list, and a live description of the selected place.
- **Shared spaces**: what residents share.
- **Book a visit**: a demo form with native validation. Submitting it shows a confirmation that says plainly it's a demo. **Nothing is sent or stored**; reloading the page clears it.

All visuals are CSS and SVG drawn for this site. The site uses no photos, videos or downloaded images.

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, GSAP 3, Lenis 1. Fonts are Fraunces (display) and Hanken Grotesk (text), self-hosted at build time through `next/font/google`.

```
app/
  layout.tsx            fonts, metadata, pre-paint motion preference
  page.tsx              composes the sections
  content.ts            all fictional copy and data
  globals.css           base styles and component styles
  styles/tokens.css     design tokens (single source)
  components/           header, menu, hero, sections, dialog, map, plan, footer
  hooks/                Lenis + GSAP setup, scroll lock, motion token reader
  icon.svg              favicon
public/drawings/        the five gallery drawings (SVG, drawn for this site)
tests/                  Playwright page flow
```

### Design tokens

`app/styles/tokens.css` holds every token: the stone and clay palette with a single terracotta accent, the type scale, spacing, radii, shadows, motion durations and easing, the focus ring, and the hover, press, selected, disabled, loading and error states. Tokens in `@theme` also produce Tailwind utilities. GSAP reads the `--motion-duration-*` tokens at runtime, and under `prefers-reduced-motion` those tokens collapse to `0ms`.

## Run it

Requires Node 20.18.1 or newer.

```sh
npm ci
npm run dev          # http://localhost:3000
npm run build && npm run start
```

## Verify

```sh
npm run typecheck
npm run build
npx playwright test  # or: npm run test:e2e
```

Playwright serves the static export in `out/` (`npm run start` on port 3101) in installed Google Chrome, so build first. The spec in `tests/canopy-residences.spec.ts` walks the whole page at 1440×1000 and 390×844 using roles and labels. It covers:

- the skip link
- the menu: toggling, Escape returning focus to the button, and closing on link click
- the layout tabs, including the keyboard
- the gallery: counter, wrap-around and Escape
- the map pins, list and live description
- form validation, the demo confirmation and resetting the form
- no horizontal overflow, every image loaded, and no console or page errors

A separate test checks that reduced motion turns off Lenis and the intro. The run also writes the preview screenshots `public/preview.png` and `docs/mobile-preview.png`.

## Accessibility

- Visible focus ring on every control.
- Contrast meets WCAG AA. Contrast ratios are noted next to the tokens.
- Landmarks and section regions are labelled.
- The full-screen menu makes the page behind it inert.
- The gallery uses the native modal `<dialog>`.
- Reduced-motion preferences are respected.

## Deploy

Every push to `main` runs `.github/workflows/pages.yml`, which builds a static export (`output: 'export'`) and publishes `out/` to GitHub Pages at https://abdelfatah-ashour.github.io/canopy-residences/. The workflow passes the Pages sub-path in as `PAGES_BASE_PATH`; local builds leave it empty and run from the root.
