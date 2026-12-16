# Artist Portfolio Template

A one-page portfolio for actors and performers: hero, bio, headshots, production gallery, videos, a productions list and contact.

**Setting up a new client? Start with [SETUP.md](SETUP.md):** what to ask the client for, and the developer steps.

The productions list reads a published Google Sheet (CSV). The sheet format is in [GOOGLE_SHEETS_SETUP.md](GOOGLE_SHEETS_SETUP.md).

## Develop

```sh
npm install
npm run dev        # http://localhost:8080
npm run build      # static site in /dist
```

Stack: Vite, React, TypeScript, Tailwind, shadcn/ui, TanStack Query. Deploy `/dist` to Vercel, Netlify or Cloudflare Pages.

## Phone-width check

Every change gets this before it goes live (and before handing a site to a client):

```sh
npm run check:mobile
```

It starts the dev server, loads the home page at 320, 360, 390, 768 and 1280px in Chrome, and **fails if anything makes the page wider than the screen**, which is what makes a site look off-centre on phones. It names the element that sticks out, warns about tap targets under 44px, and saves full-page screenshots to `mobile-check/` (git-ignored). Look at the 360px ones. Check a deployed site with `BASE_URL=https://… npm run check:mobile`. Script: [`scripts/check-mobile.mjs`](scripts/check-mobile.mjs).

## Page changes

Pages fade into each other with no reload, the header stays still, new pages open at the top and Back returns to the same spot. It uses React Router and the browser's own view transitions, with no animation library. Timings are in `src/page-transitions.css`.

When adding a page:
- Add the route in `src/App.tsx`, and put `viewTransition` on every internal `<Link>` (or `navigate(path, { viewTransition: true })`).
- Keep `createBrowserRouter`. `<BrowserRouter>` ignores `viewTransition` without any warning.
- Don't set `scroll-behavior: smooth` on `html`. It makes new pages glide to the top.

Once there are two or more pages, start the dev server and run `npm run check:pages -- / /your-page` (list every page). It clicks through them and fails on a reload, a glide or a missing fade.
