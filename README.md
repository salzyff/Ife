# ILÉ

**Objects of quiet intention — a Lagos-born homeware studio.**

ILÉ is an editorial e-commerce storefront for a fictional Nigerian homeware studio. Furniture, lighting and objects are designed in Lagos and made by hand across Nigeria in iroko, adire, raffia and brass.

Built with React 18, React Router and Vite, with a bespoke CSS design system — no UI framework.

---

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
```

Production build:

```bash
npm run build
npm run preview  # http://localhost:4173
```

The built site in `dist/` can also be opened directly from disk (`dist/index.html`). Hash routing and relative asset paths keep every route working from `file://`, a subfolder or a static host without rewrite rules.

---

## What's inside

- **Home** — editorial hero, manifesto, new arrivals, studio story, collection banner, bestsellers, press marquee, rotating testimonials, journal and showroom CTA.
- **Shop** — category filters, five sort orders, live counts and a made-to-order note.
- **Product** — gallery with thumbnails, finish swatches, quantity, add-to-bag, accordions for details/delivery/care, related pieces and a pull quote.
- **Saved** — wishlist persisted in `localStorage`.
- **Checkout** — contact, Nigerian delivery address with state select, demo card payment, promo code, VAT, delivery thresholds and an order confirmation.
- **Studio** — brand story, materials (iroko, adire, brass), journal, care/trade information and contact details.
- **Chrome** — announcement marquee, sticky header, cart drawer, search overlay (`/` shortcut), mobile menu, preloader, custom cursor, scroll progress and toasts.

All commerce is client-side and persisted under the `ile-store-v1` key.

### Demo details

| | |
|---|---|
| Currency | Nigerian naira (`en-NG`, e.g. `₦3,950,000`) |
| Free delivery | Orders over **₦2,000,000** |
| Standard delivery | **₦45,000** |
| VAT | **7.5%** |
| Promo code | **ILE10** — 10% off |
| Order numbers | `ILE-######` |
| Showroom | 14 Glover Road, Ikoyi, Lagos |
| Contact | `studio@ile.example` · `+234 901 234 5678` |

Payments are a demonstration only — no card is charged and no data leaves the browser.

---

## Structure

```
src/
  components/   chrome, product cards, cart, search, menu, controls, icons
  data/         product catalogue, NGN money/date formatters
  pages/        Home, Shop, Product, Saved, Checkout, Studio, NotFound
  store/        cart + wishlist context with localStorage
  styles/       base tokens, chrome, home, catalog, checkout, studio,
                identity (indigo/adire layer) and responsive rules
```

Photography is loaded from Unsplash's CDN, so the demo stays lightweight. Type is Instrument Serif and Manrope.

---

© Ilé Studio Ltd. A design demonstration.
