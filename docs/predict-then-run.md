# Predict, then run

## The function

`getStockStatus` in `js/viewmodels/CatalogViewModel.js` (ViewModel layer). I wrote it myself. It turns a product's `stock` number into the computed field that drives the "Low stock" / "Sold out" badge. Catalog, Detail and Home all use it.

```js
export const LOW_STOCK_THRESHOLD = 3;

export function getStockStatus(stock) {
  if (stock == null) {
    return 'sold-out';
  } else if (stock > LOW_STOCK_THRESHOLD) {
    return 'in-stock';
  } else if (stock <= 0) {
    return 'sold-out';
  } else {
    return 'low-stock';
  }
}

```

**Possible return values:** `'in-stock'`, `'low-stock'`, `'sold-out'`.

## Predictions (written before running)

Written on: 28 Nov 2026 08:40 (committed before I ran anything; see commit "<commit message>")

| # | Input | Predicted output | My reasoning |
|---|-------|------------------|--------------|
| 1 | 0 | 'sold-out' | An integer of 0 is not null, is lower than LOW_STOCK_THRESHOLD and evaluates as true when compared as less than or equal to 0. |
| 2 | 124141425 | 'in-stock' | An integer of 124141425 is not null, and is higher than LOW_STOCK_THRESHOLD. |
| 3 | '0' | 'low-stock' | '0' is a string, but it's still not null, and because it's a string, it will not pass the next two if-checks. |

## How I ran it

Served the app with a local HTTP server, opened it in the browser, then ran this in DevTools → Console:

```js
const { getStockStatus } = await import('./js/viewmodels/CatalogViewModel.js');
[0, , 124141425, "0"].map(v => ({ input: v, type: typeof v, output: getStockStatus(v) }));
```

## Results

| # | Input | Predicted | Actual | Match? |
|---|-------|-----------|--------|--------|
| 1 | `…` | `'…'` | `'…'` | ✅ / ❌ |
| 2 | `…` | `'…'` | `'…'` | ✅ / ❌ |
| 3 | `…` | `'…'` | `'…'` | ✅ / ❌ |

## Explaining the mismatches

<!-- For each ❌: what actually happened, which line of the function caused it, and why. If there were no mismatches, say so and explain which line produced each result. -->

## What I'd change (optional, one line)

<!-- e.g. whether the function should guard against this input, and whether it can happen given the schema's `stock integer ≥ 0` check. -->