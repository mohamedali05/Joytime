# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Marketing site for **JoyTime** (restaurant · café · game park in Tunisia): home,
menu (flipbook / vertical reading), birthday packages, and contact. The UI copy is in
**French** — keep new user-facing strings in French and match the existing tone.

- **Frontend**: React 19 + Vite + React Router 7 (single-page app).
- **Reservations**: a Vercel serverless function ([api/reservation.js](api/reservation.js))
  that emails birthday reservation requests via SMTP.

## Commands

```bash
npm install        # once, installs frontend deps
npm run dev        # dev server → http://localhost:5173
npm run build      # production build → dist/
npm run preview    # serve the production build locally
npm run lint       # ESLint (flat config, eslint.config.js)
```

`npm run dev` does not serve `api/`; use `vercel dev` to test the reservation
function locally (see README.md for the env variables).

There is no test suite.

## Architecture

- Entry: [src/main.jsx](src/main.jsx) mounts [src/App.jsx](src/App.jsx), which is
  the `BrowserRouter` + persistent `<Navbar />` + four routes: `/` (Home),
  `/menu`, `/anniversaire`, `/nous-contacter` (Contact). Add a page by creating a
  component under `src/pages/`, a route in `App.jsx`, and a `<Link>` in
  [src/components/Navbar.jsx](src/components/Navbar.jsx).
- Styling is plain CSS, one file per area in `src/styles/`, imported directly by
  the component that uses it (e.g. `import "../styles/menu.css"`). Global styles /
  design tokens live in [src/styles/global.css](src/styles/global.css), imported
  once in `main.jsx`. There is no CSS-in-JS or utility framework.
- Home copy (hero text, service card text incl. **Markdown** rendered via
  `react-markdown`) is data-driven from [src/data/homeText.js](src/data/homeText.js).
  Edit content there, not in JSX.
- Images are `.webp`, imported as ES modules from `src/assets/` so Vite fingerprints
  them. `Card` accepts either a single image or an array (it renders a carousel when
  given an array).

### Menu flipbook ([src/pages/Menu.jsx](src/pages/Menu.jsx))

The most involved component. Pages are loaded with `import.meta.glob` from
`src/assets/new_menu/*.webp` (sorted by filename) — **add/reorder menu pages by
changing files in that folder** and updating `menuPageAlts` in
[src/data/menuText.js](src/data/menuText.js) (same order). It renders in two modes
decided purely by available geometry, not device model:

- **Spread / book mode** (`react-pageflip`) when `window.innerWidth >= 900` AND
  landscape — two portrait pages side by side. Page width is sized from the
  stage width (capped by `MAX_PAGE` = 720px) so the text stays readable; the
  book is therefore taller than the screen and the user scrolls to read it
  (side arrows and the counter bar are sticky; flipping scrolls back to the
  top of the book).
- **Vertical reading mode** otherwise: pages stacked full width (max 760px), read
  by scrolling the page; a sticky bottom bar shows the page counter and
  prev/next buttons (an `IntersectionObserver` tracks the current page).

Page 1 loads first with high priority; the other pages only get their `src` once
it has loaded (or after 2 s at the latest). `PAGE_RATIO` (Menu.jsx) and `aspect-ratio` (menu.css) must match
the images' width/height (currently 0.55, rendered from
`src/data/Menu_Joytime.pdf` cropped to its trim box; the PDF's 8th
page, a back cover with a QR code, is deliberately not on the site).

A `ResizeObserver` + resize/orientation listeners recompute the mode and page
dimensions from the rendered stage size and the fixed `PAGE_RATIO`. When editing,
preserve this measurement-driven approach rather than hardcoding breakpoints for
specific devices.

### SEO (référencement)

Production URL: `https://www.joytimetunisie.com` (`SITE_URL` in
[src/data/seoText.js](src/data/seoText.js)). Hosted on Vercel; `vercel.json`
rewrites every non-`/api/` path to `index.html` (SPA, no SSR/prerender).
Target searches are local: café/restaurant avec espace enfants, aire de jeux,
salle d'arcade, PS5, anniversaire enfant — always tied to **Aouina, Tunis**.

- **Per-page title + description**: [src/data/seoText.js](src/data/seoText.js),
  keyed by route path. [src/components/Seo.jsx](src/components/Seo.jsx)
  (mounted once in `App.jsx`) applies them on each route change: `document.title`,
  `meta description`, `og:title/description/url` and `link rel=canonical`.
  Unknown paths fall back to `/` and
  lookup is case-sensitive, so always link in lowercase (`/menu`, not `/Menu`). Keep titles ≲ 60 chars, descriptions ≲ 155.
- **Static head in [index.html](index.html)**: the `/` title/description/canonical
  and Open Graph tags are hard-coded there too, because WhatsApp/Facebook
  previews don't run JS — **keep them identical to `seoText["/"]`**. Share image
  is `public/og-image.jpg` (1200×630, neon logo).
- **Structured data**: a JSON-LD block in `index.html`
  (`EntertainmentBusiness` + `CafeOrCoffeeShop`) with address, phone, menu URL
  and social links (`sameAs`). Name / address / phone must stay identical
  across this block, [src/pages/Contact.jsx](src/pages/Contact.jsx),
  `seoText["/nous-contacter"]` and the Google Business Profile listing:
  JoyTime, 59 Avenue Khaled Ibn El Walid, Aouina, Tunis 2045, +216 98 785 305.
- **Birthday packs structured data**: `packsDonneesStructurees` in
  [src/data/packsAnniversaire.js](src/data/packsAnniversaire.js) (`OfferCatalog`,
  prices in TND), generated from the pack list and rendered by `Anniversaire.jsx`.
  The starting price (350 DT / 10 people) is also written in the page intro,
  `homeText.js` and `seoText["/anniversaire"]`.
- **`public/robots.txt`** (allow all, points to the sitemap) and
  **`public/sitemap.xml`** (the four routes;
  update `lastmod` when a page's content really changes).
- **Text Google can read**: the menu is made of images, so its content is
  duplicated in `alt` text in [src/data/menuText.js](src/data/menuText.js)
  (`menuPageAlts`, one entry per file of `src/assets/new_menu/`, in order).
  Update it when the visuals change. The birthday packs are real text, in
  [src/data/packsAnniversaire.js](src/data/packsAnniversaire.js). The Home
  page has a keyword-rich Markdown `presentation` block in `homeText.js`
  (internal links starting with `/` are rendered as router `<Link>`s).

**Adding a page**: besides the route/Navbar link, add its entry to `seoText.js`
and its URL to `public/sitemap.xml`.

Off-site (not in the repo, but the biggest lever for local search): the Google
Business Profile listing (business.google.com) — primary category Café or
Restaurant, extra categories « Aire de jeux intérieure » / « Salle d'arcade »,
hours, photos, link to the site — and Google Search Console (submit the sitemap).

### Reservations ([api/reservation.js](api/reservation.js))

Vercel serverless function, `POST /api/reservation`, called by the form in
[src/components/PanneauReservation.jsx](src/components/PanneauReservation.jsx)
(side panel opened by each pack's « Réserver » button on `/anniversaire`). It
validates the request, then sends an email via SMTP (`nodemailer`). The
`FORMULES` values must match the pack names in `packsAnniversaire.js`, and
the phone / date / count constraints must stay in sync with the form. Errors are
returned as `{ erreur }` in French and shown to the user as is.

Env variables (Vercel project settings): `SMTP_HOST`, `SMTP_PORT` (default 465),
`SMTP_USER`, `SMTP_PASSWORD`, `MAIL_TO`.
