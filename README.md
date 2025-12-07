# ShopHub – Mini E‑commerce Dashboard

React + TypeScript + Vite project that showcases a product catalog with search, category filtering, and a lightweight cart experience backed by a mock API.

## Features
- Product listing fetched with React Query from a local json-server at `http://localhost:5500/products`.
- Search bar and category chips with a curated “featured” view on first load.
- Cart with quantity controls, removal, and localStorage persistence.
- Responsive navigation with mobile menu, inline search, and quick cart peek.
- Tailwind-powered styling plus About/Contact pages for portfolio context.

## Tech Stack
- React 19, TypeScript, Vite
- React Router 7
- @tanstack/react-query for data fetching/caching
- Tailwind CSS 4 for styling
- Axios + json-server for the mock API

## Getting Started
1) Install dependencies: `npm install`
2) Start the mock API: `npm run json-server` (serves `data/db.json` on port 5500)
3) Run the app: `npm run dev` and open the URL Vite prints (usually `http://localhost:5173`)
4) Build for production: `npm run build` then `npm run preview` to test the bundle

## Available Scripts
- `npm run dev` – start the Vite dev server
- `npm run build` – type-check and build for production
- `npm run preview` – preview the production build locally
- `npm run lint` – run ESLint
- `npm run json-server` – serve mock data from `data/db.json`

## Project Structure (key bits)
- `src/Components` – Navigation, product grid, cart drawer, footer
- `src/Context` – Product and cart context providers + types
- `src/Hooks` – typed hooks to consume contexts
- `src/Pages` – Home, About, Contact routes
- `data/db.json` – product seed data for json-server

## Customization
- Update `data/db.json` to change products/categories.
- Adjust Tailwind styles in `src/index.css` and component classes for branding.
- Point the Axios base URL in `src/Context/ProductContext.tsx` to your own API if needed.
