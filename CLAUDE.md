# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Marketing site for **JoyTime** (restaurant · café · game park in Tunisia): home,
menu (flipbook/carousel), birthday packages, and contact. The UI copy is in
**French** — keep new user-facing strings in French and match the existing tone.

- **Frontend**: React 19 + Vite + React Router 7 (single-page app).
- **Backend** (optional, not wired into the frontend): FastAPI service that emails
  birthday reservation requests via SMTP.

## Commands

```bash
npm install        # once, installs frontend deps
npm run dev        # dev server → http://localhost:5173
npm run build      # production build → dist/
npm run preview    # serve the production build locally
npm run lint       # ESLint (flat config, eslint.config.js)
```

Backend (only if working on the API — see README.md for full setup):

```bash
cd backend
uvicorn main:app --reload --port 8000   # API → http://localhost:8000 (docs: /docs)
```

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
changing files in that folder**, no code change needed. It renders in two modes
decided purely by available geometry, not device model:

- **Spread / book mode** (`react-pageflip`) when `window.innerWidth >= 900` AND
  landscape — two portrait pages side by side.
- **Carousel mode** (scroll-snap, one panel) otherwise.

A `ResizeObserver` + resize/orientation listeners recompute the mode and page
dimensions from the rendered stage size and the fixed `PAGE_RATIO`. When editing,
preserve this measurement-driven approach rather than hardcoding breakpoints for
specific devices.

### Backend ([backend/main.py](backend/main.py))

Single `POST /api/reservations` endpoint. Validates a `ReservationRequest`
(pydantic — the `formule` values and phone/count constraints must stay in sync
with the frontend form) and sends an email via SMTP using `backend/.env`
(`SMTP_*`, `MAIL_TO`, `FRONTEND_ORIGIN`). CORS allows only `FRONTEND_ORIGIN`.

> **Note:** the Anniversaire form ([src/pages/Anniversaire.jsx](src/pages/Anniversaire.jsx))
> currently only `console.log`s + `alert`s the reservation — it does **not** yet
> call `POST /api/reservations`. Wiring the form to the backend is the intended
> integration point if that work comes up.
