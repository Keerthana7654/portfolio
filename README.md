# Keerthana R. — Portfolio (React + Vite)

A cinematic, scroll-driven portfolio built with **React 19**, **Vite 7** and **Lenis** smooth scrolling.

## Run it locally

You need **Node.js 20 or newer**.

```bash
npm install      # install dependencies (first time only)
npm run dev      # start the dev server at http://localhost:5173
```

## Build for production

```bash
npm run build    # outputs the static site to dist/
npm run preview  # serve dist/ locally to check the build
```

## Deploy

`.github/workflows/deploy.yml` builds the site and publishes `dist/` to **GitHub Pages** on every push to `main`
(the same workflow as the previous version of this repo, so the custom domain keeps working).

## Where things live

| What | Where |
| --- | --- |
| All text, projects, stats, skills, links | `src/data.js` |
| Page sections | `src/components/` (Hero, About, Work, CoreProjects, Skills, Journey, Contact) |
| Shared animation loop + smooth scroll | `src/motion.js` |
| Styles | `src/styles.css` |
| Portrait, project screenshots, resume | `public/assets/` |

To change the portrait, replace `public/assets/portrait.webp` with a transparent-background image of the same name.
