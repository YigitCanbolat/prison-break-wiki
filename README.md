# 🔓 Prison Break Wiki

SE 3355 Web Programming – Midterm Project

A React + Tailwind wiki for the Prison Break TV series, powered by the **TVmaze public API**.

## Features

- 🏠 **Home Page** — Show info, stats, synopsis, navigation
- 📅 **Seasons** — All 4 seasons with detail pages
- 📺 **Episodes** — Full episode list with **search** and **season filter**, paginated "Load More"
- 👤 **Cast** — All cast members with **name search**, detail pages
- 🔗 Dynamic routing via React Router (`/seasons/:id`, `/episodes/:id`, `/cast/:id`)
- ⏳ Loading states & error handling on all pages
- 📱 Fully responsive layout
- 🎨 Dark prison-themed UI with Tailwind CSS

## Tech Stack

- **React 18** (Vite)
- **React Router DOM v6**
- **Tailwind CSS v3**
- **TVmaze API** (public, no key required)

## Setup & Run

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Build & Deploy (Vercel)

```bash
npm run build
```

Upload the `dist/` folder to Vercel, or connect your GitHub repo and deploy automatically.

## API

Uses [TVmaze API](https://www.tvmaze.com/api) — free, no auth required.

- `GET /shows/33` — Prison Break show info
- `GET /shows/33/seasons` — All seasons
- `GET /shows/33/episodes` — All episodes
- `GET /shows/33/cast` — Cast list
- `GET /seasons/:id/episodes` — Episodes per season
- `GET /episodes/:id` — Single episode
- `GET /people/:id` — Actor detail
