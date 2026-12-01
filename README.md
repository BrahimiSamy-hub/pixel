# Pixel Creative Agency — pixelcreativeagency.net

Website of Pixel Creative Agency (Batna, Algeria): six studios, a portfolio and a shop, in French, English and Arabic.

## Stack

- **Next.js 16** App Router, Server Components by default, Turbopack, React Compiler, TypeScript strict
- **next-intl 4** for routing and messages (`/fr`, `/en`, `/ar`; Arabic is right-to-left)
- **Tailwind CSS 4**, configured in CSS (`src/app/globals.css`)
- **zod** for server-side validation, **zustand** for the cart, **lucide-react** icons, **sonner** toasts

## Scripts

```bash
npm run dev        # http://localhost:3001 (3000 is the ERP dashboard)
npm run build      # production build (all pages are statically generated)
npm run start
npm run lint
npm run typecheck  # regenerates route types, then tsc
```

## Where things live

| Path | What |
| --- | --- |
| `src/app/[locale]/…` | Pages. URLs keep the historical French slugs in every locale (SEO). |
| `src/app/actions/` | Server actions: contact form, express quote, orders. |
| `src/components/` | `ui/` primitives, `layout/` header/footer/consent, `sections/` shared blocks, feature folders. |
| `src/messages/{fr,en,ar}.json` | All copy. `fr.json` is the reference: keys are type-checked against it. |
| `src/lib/` | Site constants, SEO/metadata helpers, shop API client, cart store, formatting. |
| `src/data/` | Types and helpers for portfolio, reviews and team (the data comes from the API); sign mockup images. |
| `src/assets/` | Images imported statically (sizes and blur placeholders come for free). |

## Content and data

Business data comes from the **Pixel API** (`../pixelErp_Backend`) and is managed in the ERP
dashboard. Server-side only (`src/lib/pixel-api.ts`, `PIXEL_API_URL`), cached 5 minutes; the
dashboard refreshes the cache at once through `src/app/api/revalidate` (`REVALIDATE_SECRET`).

- **Shop** (`src/lib/api.ts`): categories, products, designs and sizes (dashboard: Boutique). Old
  product and category URLs (former shop ids) still work.
- **Orders** (`src/app/actions/order.ts`): sent to the API, which prices them; they land in Commandes.
- **Delivery fees** (`src/lib/delivery.ts`): per wilaya, passed to the cart by the layout.
- **Quote builders and contact form** (`src/app/actions/lead.ts`, `contact.ts`): saved as requests
  (Demandes) before WhatsApp opens, with a reference (DEM-…) in the message.
- **Quote builder prices** (`src/lib/price-sheets.ts`): published sheets (Tarifs) replace the
  defaults in `src/shared/catalog` (see "Shared catalog" below).
- **Portfolio, reviews, rating, team** (`src/lib/content.ts`, dashboard: Contenu).
- **Contact details, rating, GA id**: `src/lib/site.ts`.

## Shared catalog

`src/shared/catalog/*` holds the quote builders' offers, prices and pricing rules; the mobile app
copies it (`npm run sync:catalog` there). Each priced file ends with `apply<Service>Sheet()`: the
values published from the dashboard replace the defaults (ES module live bindings, so every
function reads them). Pages wrap a builder in `<PriceSheets {...await getPriceSheets()}>`.
After changing a catalog file's structure (new offer, new field), run
`npx tsx scripts/export-price-sheets.ts` to update the API's templates.

Prices still written in message texts (Metadata descriptions, Dev FAQ) do not follow the sheets:
update them by hand when a price changes.

## Translations

1. Add the key to `src/messages/fr.json`, then the same key to `en.json` and `ar.json`. TypeScript flags any `t('…')` call to a missing key.
2. Use ICU syntax for plurals: `{count, plural, one {…} other {…}}`. Arabic also has `two`, `few` and `many`.
3. Server Components use `getTranslations`. Client Components use `useTranslations`, and their namespace must be listed in `clientNamespaces` in `src/app/[locale]/layout.tsx`.

## RTL rules

- Use logical utilities only: `ms-/me-`, `ps-/pe-`, `inset-s-/inset-e-`, `text-start/end`, `border-s/e`. Avoid `left/right`, `ml/mr`.
- Add `flip-rtl` to directional icons (arrows, chevrons).
- Wrap phone numbers, emails and codes in `dir="ltr"`. In Arabic messages, wrap numeric ranges (`09:00–18:00`, `60×40`) in the isolates U+2066 … U+2069.
- Don't add letter-spacing or uppercase to Arabic: `globals.css` resets both under `:lang(ar)`, and the type utilities (`text-h1`, `text-label`…) add extra line-height for Arabic.
- Numbers and dates go through `src/lib/format.ts`, which uses `ar-DZ`: Western digits and Algerian month names.

## Brand

The identity follows the new Pixel logo (V1 "Nouvelle identité"). Tokens live in `src/app/globals.css`:

- **Colours:** ink `#0F1010` background, paper `#F0EFEF` text, flame `#EE7D22` as the only solid accent. The ember → flame → amber gradient (`#E75924 → #EE7D22 → #F6A43D`) is reserved for the symbol and one word of a page title (`text-brand-gradient`). The old studio colour tokens (`teal`, `yellow`…) still exist but resolve to the brand accent.
- **Type:** Archivo ExtraBold at 112 % width for headings (echoes the PIXEL wordmark), Barlow Condensed wide-tracked capitals for labels, buttons and navigation (echoes the CREATIVE AGENCY tagline), Archivo Regular for body text. Readex Pro for Arabic.
- **Shapes:** `clip-mark` (alias `clip-hex`) is the P symbol, used for the hero photo mask, bullets and badges. Buttons use `clip-chamfer`: the symbol's forward point, mirrored in RTL. Corners stay tight (4 px).
- **Logo files:** `src/assets/brand/` (full logo, lockup without tagline, symbol, white symbol).

## Digital cards (Pixel Cards)

Cards, client accounts and the mobile app's API live in the **Pixel API** (`../pixelErp_Backend`,
section "Pixel Cards"); they are managed from the ERP dashboard (client page → "Pixel Card").
This site only renders the public page:

| Path | What |
| --- | --- |
| `src/app/c/[slug]/[[...lang]]/` | Public page. `/c/<user>` uses the client's default language, `/c/<user>/ar` forces one. Own `<html>`: no site header/footer. Loads `GET /v1/public/cards/<user>` and counts the view after the response. |
| `src/components/card/` | Page markup and its five themes (`aurora`, `minimal`, `bold`, `card`, `elegant`) in `card-page.module.css`. `theme-vars.ts` adjusts the client's colours until text keeps WCAG AA contrast on each theme. |
| `src/lib/card-types.ts` | Type-only copy of the API's card schema (also mirrored by the mobile app). |
| `src/lib/pixel-api.ts` | Server-only client for the Pixel API (`PIXEL_API_URL`). |

Images and the vCard are served by the API (absolute URLs). The QR code holds
`<CARD_BASE_URL>/c/<user>`, where `CARD_BASE_URL` is set **on the API** and must be this site's
final domain.

### Local setup

```bash
cp .env.example .env.local   # PIXEL_API_URL=http://localhost:4000
# in ../pixelErp_Backend: npm run dev, and npm run seed:cards:demo for /c/demo
npm run dev
```
