# Carmon Colangelo: 20-Year Survey

A browsing site for Bruno David Gallery's *Carmon Colangelo: 20-Year Survey* (April 24 – June 27, 2026), built for collectors to explore available works and prices ahead of visiting the gallery in person.

Built with React, TypeScript, Vite, and Tailwind CSS v4.

## Features

- Masonry grid of all 61 works from the exhibition checklist, with title, medium, dimensions, and price
- Full-page image viewer with keyboard/arrow navigation between works
- Filters by medium, size, and price, plus search and sort
- A "Viewing List" (saved locally in the browser) that emails a shortlist to the gallery ahead of a visit

## Development

```bash
npm install
npm run dev      # start local dev server
npm run build    # type-check and build for production
```

## Deployment

Deployed on Cloudflare Pages, connected to this GitHub repo for automatic deploys on push.

- **Build command**: `npm run build`
- **Build output directory**: `dist`
