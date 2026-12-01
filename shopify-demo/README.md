# Saffron & Dew: Shopify demo store

A white-label Shopify showcase by Sparta Labs. Saffron & Dew is a fictional small-batch
Ayurvedic skincare brand, built to show agencies the kind of custom Shopify theme work we deliver.
All brand copy, testimonials and product photos are placeholder demo content.

## What's in the store

- 16 products across 5 collections (Cleanse, Treat, Hydrate, Protect, Bestsellers), with variants,
  compare-at sale prices and a bundled "Glow Ritual Set".
- A fully custom home page and product page on Shopify's current theme architecture
  (Liquid blocks with `{% doc %}` and schema, no app dependencies).

## Custom pieces

| Block | What it does |
| --- | --- |
| `sd-hero` | Split editorial hero with a floating "bestseller" product chip linked to the hero product |
| `sd-marquee` | Seamless scrolling ingredient strip (respects reduced motion) |
| `sd-collection-tile` | Numbered "ritual step" collection tiles with hover zoom and live product counts |
| `sd-product-card` | Product card with hover image swap, sale badge and a one-tap **Quick add** to the cart drawer |
| `sd-bundle` | "Complete your ritual" bundle builder on the product page: tick items, live total, adds all in one cart request |
| `sd-perks`, `sd-accordion` | Reassurance perks under Add to cart, and native `<details>` accordions |
| `sd-story`, `sd-review` | Arched-image brand story with stats, and a testimonial wall |
| `sd-shipping-bar` | Free-shipping progress bar inside the cart drawer that updates with every cart change |
| `sd-announcement` | Announcement strip above the header |
| `sd-motion.js` | Motion layer: word-by-word headline reveals, staggered scroll reveals, count-up stats, hero image unveil and parallax, button and card hover effects. Fully off for visitors who prefer reduced motion |

Scripts are tiny custom elements (`sd-quick-add.js`, `sd-bundle.js`) that use Shopify's
`Shopify.actions.updateCart` / `openCart` standard actions, so they share the theme's own cart
drawer, counters and analytics events.

## Folder layout

```
theme/
  assets/      saffron-dew.css, sd-quick-add.js, sd-bundle.js, sd-motion.js
  blocks/      the 11 sd-* blocks
  templates/   index.liquid (full), product-additions.liquid (what was added to the stock product template)
  layout/      theme-additions.liquid (five one-line additions to the stock layout)
  locales/     sd.en.json and sd.en.schema.json (merge under "sd" in en.default.json / en.default.schema.json)
  config/      settings_data.json (palette, Playfair Display + Manrope, pill buttons)
```

These files sit on top of Shopify's stock starter theme; only the files above were added or changed.

## Notes

- The free-shipping bar and perks are visual only. Real free shipping needs a shipping rate set up
  in Shopify admin.
- The bundle adds the items at their normal prices. A real bundle discount would be an automatic
  discount in Shopify admin; the preview store used for this demo doesn't allow creating discounts.

## Screenshots

- `screenshots/home-desktop.webp`
- `screenshots/product-desktop.webp`
- `screenshots/home-mobile.webp`
