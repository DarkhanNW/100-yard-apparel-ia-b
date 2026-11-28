# 100-Yard Apparel Storefront (IA-B)

A three-screen storefront for **100-Yard Apparel**, "Built for the Bowl": NFL jerseys, hoodies and game-day tees for Filipino fans. It runs on CDN-loaded React with in-browser Babel and reads live rows from my own Supabase database. Individual Assessment B, ITMGT 45.03.

## Screens

- **Home** (`#/`): the value proposition, three featured products (one per category), and a link to Browse.
- **Browse** (`#/browse`): the product grid, narrowed by a name search (`name=ilike.*term*`).
- **Detail** (`#/product/:id`): one product fetched with `id=eq.:id`. An unknown id returns `200 []` and shows a "not found" screen.

Each fetching screen has four states: loading, empty/not found, error with Retry, and ready. The one computed field is `stockStatus` (`in-stock` / `low-stock` / `sold-out`). `getStockStatus` in `CatalogViewModel.js` derives it, and the View shows it as a badge.

## How to run

Needs a browser and Python (or any static server). No build step, no npm.

1. Create a Supabase project. In the SQL Editor, run `db/schema.sql`, then `db/seed.sql`.
2. Copy `config.example.js` to `config.js` and fill in the project URL and **publishable** key (Project Settings → API). `config.js` is gitignored. Never use the secret / `service_role` key.
3. From the repo root, start a server: `python -m http.server 8000` (on Windows you may need `py -m http.server 8000`).
4. Open <http://localhost:8000>. Double-clicking `index.html` will not work, because Babel can't load scripts over `file://`.

If every screen shows the error state, the free project may be paused; restore it from the dashboard.

## Database

| Table | Columns | Access |
|---|---|---|
| `products` | `id` (identity), `sku` (unique), `name`, `category`, `price numeric(10,2) ≥ 0`, `stock integer ≥ 0`, `image_url`, `created_at` | RLS on; policy "anyone may read products" (select, anon) **and** `grant select` to anon |
| `orders` | `id`, `customer_name`, `customer_email`, `total`, `created_at` | RLS on; no policy, no grant; empty until Finals |
| `order_items` | `id`, `order_id` → `orders` (cascade), `product_id` → `products`, `quantity > 0`, `unit_price` | Same as `orders` |

The seed adds 10 products (4 jerseys, 3 hoodies, 3 tees) at real peso prices. The Limited Run Championship Tee is sold out (stock 0) and the Midnight Alternate Jersey is low stock (stock 3, threshold 3).

The publishable key ships in the page by design: RLS and grants are the boundary, not secrecy.

## Files and layers (MVVM)

| File(s) | Layer | Role |
|---|---|---|
| `js/models/CatalogModel.js`, `ProductDetailModel.js`, `HomeModel.js` | Model | The only files that call `fetch` or contain the Supabase URL |
| `js/viewmodels/CatalogViewModel.js`, `ProductDetailViewModel.js`, `HomeViewModel.js` | ViewModel | Hooks holding state, actions (load, search, retry) and the computed `stockStatus` |
| `js/views/Home.js`, `Catalog.js`, `ProductDetail.js`, `ui.js` | View | JSX that draws the current state; `ui.js` has shared `formatPeso`, `StockBadge`, `SiteNav` |
| `js/bridge.js` | Wiring | Imports the hooks (native modules) and exposes them to the Babel scripts as `window.ViewModels` |
| `js/app.js` | Router | Hash routing; renders the nav and the current screen |
| `index.html`, `styles.css` | Shell | CDN script tags, load order, styles (works at 375px) |

## Known limitations

- No cart, checkout or buy button in this stage, so `orders` and `order_items` stay empty.
- Search is by name only and runs on submit. There is no category filter.
- Stock is one integer per product (the total across sizes), flattened from the group's per-size stock, so the app can't show which sizes are left.
- Product images are placehold.co placeholders.
- Local only, no deployment; the free database pauses after about a week idle.
- In-browser Babel makes the first load slower and logs a Console warning.
