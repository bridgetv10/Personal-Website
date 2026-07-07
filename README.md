# bridget valdez — portfolio

Next.js 15 (App Router) + TypeScript + Framer Motion. Parchment-editorial design (inspired by realfood.gov's cream + big type), neocities soul in the details, modern machinery underneath.

## Features

- **⌘K / Ctrl+K command palette** — fuzzy search across pages, projects, links, and actions, with full keyboard navigation
- **Scroll-triggered reveals + animated stat counters** (Framer Motion, `whileInView`)
- **Animated tag filtering** on the projects page (layout animations)
- **Day/night theme** — parchment editorial by default, sleek near-black dark mode; persists in localStorage, no flash on load
- **Retro layer (quiet)** — marquee ticker on /now, live-incrementing joke visitor counter, pixel-font 88×31-style footer badges, UNDER CONSTRUCTION tag, Konami code (↑↑↓↓←→←→BA) cube rain
- Reduced-motion respected throughout; keyboard focus visible; static export deploys anywhere

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export → ./out
```

## Edit content — one file

**Everything is in `lib/data.ts`**: your links, email, resume URL, the typewriter
phrases, all five projects, the homepage stats, the /now items, and the boot
sequence lines. Search the project for `[` to find every placeholder.

Two placeholders live outside data.ts:
- your photo — replace the `.portrait` div in `app/about/page.tsx` with an `<img>`
- the optional extra bio paragraph on the same page

Design tokens (both themes) are at the top of `app/globals.css`.

## Deploy

**Vercel (recommended, free):** push the repo to GitHub → vercel.com → Import →
done. You get a `something.vercel.app` URL just like your inspiration sites, and
it redeploys on every push.

**GitHub Pages / Netlify / Neocities:** `npm run build`, then upload the `out/`
folder. The config already sets `output: "export"` and `trailingSlash: true` so
plain static hosts serve every route correctly.

## Keeping /now fresh

The Currently page is the most charming thing here *only if it's current*.
Edit `currently` in `lib/data.ts` (including the `updated` date) whenever the
rotation changes — with Vercel, updating it is: edit one file, git push, live in
a minute.
