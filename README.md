# Exact Bite · Capsule 01

Storefront for Exact Bite Capsule 01. Shoppers pick a size, add pieces to the bag, and check out. Paid orders are stored in Postgres when published, and submitted to Printful when a Printful token and Sync Variant IDs are set.

## Run

```bash
npm install
npm run dev
```

Local development uses PGlite under `DATA_DIR` (default `./data`). Until `STRIPE_SECRET_KEY` is set, browsing and the bag stay open, and checkout stays paused.

## Render

```bash
npm install
npm run build
npm start
```

`npm start` listens on `0.0.0.0` and `PORT` (default `4173`). Health check: `GET /api/health`. Set `DATABASE_URL` for Postgres, or attach a disk and set `DATA_DIR` to its mount path. `PUBLIC_BASE_URL` is optional; checkout return URLs otherwise use the request host.

## Build

```bash
npm run build
```
