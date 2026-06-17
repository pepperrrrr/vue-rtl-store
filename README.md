# Vue RTL Store

A small bilingual e-commerce storefront built with **Vue 3** and **vue-i18n**.
Switch between **English** and **العربية** and the whole layout mirrors into
proper **right-to-left** — not just translated text, but a genuinely flipped UI
with locale-aware pricing.

I built this because right-to-left support is usually bolted on at the end and
done badly. I've shipped bilingual EN/Arabic e-commerce for the Gulf market, so
this is a small, focused demo of doing RTL properly from the start.

| English (LTR) | العربية (RTL) |
| --- | --- |
| ![English view](docs/store-en.png) | ![Arabic view](docs/store-ar.png) |

## What it shows

- **One toggle flips the entire UI** between LTR and RTL by setting `dir` on the
  document — the header, product grid, cart bar, and text alignment all mirror.
- **No separate RTL stylesheet.** The layout uses CSS **logical properties**
  (`margin-inline`, `inset-inline`, `text-align: start`, …) so mirroring is
  automatic and there's nothing to keep in sync.
- **Locale-aware pricing** via `Intl.NumberFormat`: USD with Western digits in
  English, **SAR with Arabic-Indic digits** (٤٥٠٫٠٠ ر.س.) in Arabic.
- Vue 3 **Composition API**, `vue-i18n` for translations, a reactive cart.
- `?lang=ar` opens straight into Arabic (handy for sharing a direct link).

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints. Click the 🌐 button to switch languages and watch
the layout flip.

## Tech

Vue 3 · Vite · vue-i18n · `Intl.NumberFormat` · CSS logical properties.

## Why I built it

I spent a couple of years as the frontend owner of cross-border e-commerce
platforms serving the UAE market — fully bilingual English/Arabic with RTL
layouts. This is a clean, shareable distillation of the RTL/i18n patterns I used,
without any proprietary code.
