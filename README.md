# Lightshop

Live shopping demo — sports cards, Pokémon, comics, and collectibles. The app is a **single self-contained file**: [`lightshop.html`](lightshop.html) (inline CSS + JS).

Optional Stripe checkout sketch: [`server.js`](server.js) + [`package.json`](package.json).

## Repo layout

```
Lightshop/
├── lightshop.html      # Main app (open this in a browser or on GitHub Pages)
├── publish-config.js   # Publish settings reference (mirrors the block at top of lightshop.html)
├── server.js           # Optional Stripe Checkout API sketch
├── package.json
├── .env.example
├── favicon.svg
├── og-image.svg
├── robots.txt
├── sitemap.xml
├── README.md
└── docs/
    ├── BACKEND_FOUNDATION.md
    ├── INVESTOR_DEMO_KIT.md
    ├── PITCH_DECK.md
    ├── PRODUCTION_CHECKLIST.md
    └── QA_CHECKLIST.md
```

## Quick start

**Static demo (GitHub Pages, local file server):**

```bash
cd Lightshop
python3 -m http.server 8000
# Open http://localhost:8000/lightshop.html
```

Camera / mic require `http://localhost` or HTTPS — not `file://`.

**Before production deploy**, edit publish settings in `lightshop.html` (top `<script>` block, `window.LIGHTSHOP_PUBLISH`) or keep `publish-config.js` in sync:

- `siteUrl`, `indexPath`, `ogImagePath`
- `showDemoBanner: false` when fully live
- `checkoutApiBase` when Stripe API is deployed
- `supportEmail`

See [`docs/PRODUCTION_CHECKLIST.md`](docs/PRODUCTION_CHECKLIST.md) for launch readiness.

## Stripe sketch

```bash
cp .env.example .env
# Edit .env — STRIPE_*, PUBLIC_URL, and optionally CORS_ORIGIN
npm install && npm start
```

`PUBLIC_URL` is the default Checkout success/cancel base. The frontend uses `checkoutApiBase` from publish settings when opening Stripe Checkout.

## GitHub Pages

Push this folder to a repo, enable Pages (branch `main`, root or `/docs` if you prefer), and set `siteUrl` / `indexPath` in publish settings to match your URL (e.g. `https://username.github.io/lightshop/` and `/lightshop/lightshop.html`).
