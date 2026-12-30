# Break this page

**English** | [Polski](README.pl.md)

A small ceramics shop that visitors break themselves with switches. The faults are deliberate and the delays are simulated. Polish and English interface, light and dark theme.

**Live:** https://broken-page.jyn.com.pl

## Installation

Requires Node.js 22.12 or newer.

```bash
git clone https://github.com/jynq/jyn-broken-page.git
cd jyn-broken-page
npm install
npm run dev
```

## Checks and build

```bash
npm run lint
npm test
npm run build
```

The contact button opens the address from `VITE_CONTACT_URL` in `.env.production`. Every push to `main` publishes the page.

## Add a fault

1. Create a folder in `src/faults` that exports `defineFault({ id, shopClassName, ShopEffect })`.
2. Add it to `src/faults/registry.ts`.
3. Add its texts under `faults` in every file in `src/locales`.
