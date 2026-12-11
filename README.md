# Backstreet Properties

A modern, responsive Indian residential real estate marketplace built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **React Router** — inspired by MagicBricks, 99acres, and Zillow.

## Key Features

- **Buy, Sell & Rent Marketplace**: Interactive hero search with tabs for Buy, Rent, and Sell, plus city, property type, and INR budget filters.
- **Top Indian Metros**: Dedicated city explorer for Bangalore, Mumbai, Delhi NCR, Hyderabad, Chennai, Pune, Kolkata, and Coimbatore.
- **Advanced Search & Filtering**: Filter by keyword, city, Buy/Rent, property type, BHK, max budget, verified-only toggle, and sorting with Grid/List view modes.
- **Property Details (`/property/:id`)**: Image gallery with full-screen lightbox, specification ribbon, overview table, society amenities, connectivity map preview, interactive EMI calculator, and sticky owner contact/enquiry modal.
- **Post Your Property Wizard (`/post-property`)**: 4-step guided listing flow with photo presets, custom image URLs, validation, and instant publishing.
- **Owner & Buyer Dashboard (`/dashboard`)**: Manage active listings, view buyer enquiries, and bookmark saved favourites (`localStorage` persisted).
- **Adaptive Dark & Light Mode**: Automatic OS theme detection (`prefers-color-scheme`) plus a 3-state manual toggle (`Light` / `Dark` / `System`).
- **SEO & PWA Ready**: JSON-LD structured data, Open Graph meta tags, `sitemap.xml`, `robots.txt`, and `manifest.json`.

## Tech Stack

- React 19 + Vite
- Tailwind CSS 3 (`darkMode: 'class'`)
- Framer Motion
- Lucide React Icons
- React Router DOM

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run lint
```
