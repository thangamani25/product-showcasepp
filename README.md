# Shipyard

A small product catalog built with Next.js and TypeScript. Browse six everyday objects from the home page, then open a pre-rendered detail page for any item.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the catalog.

## Build

```bash
npm run build
```

## Project structure

```text
app/
  components/       reusable product card, artwork, and site header
  data/products.ts  Product type, catalog data, and getProduct helper
  products/[id]/    dynamic product detail page and static params
  not-found.tsx     friendly 404 page
  page.tsx          home page and responsive product grid
  globals.css       storefront styles
```
