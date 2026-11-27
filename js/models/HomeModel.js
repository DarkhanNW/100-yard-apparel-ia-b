// Model layer: talks to Supabase only. No DOM, no React state, no business rules.
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from '../../config.js';

const HOME_PRODUCT_COLUMNS = 'id,sku,name,category,price,stock,image_url';

// GET the products whose sku is in the given list, e.g.
// /rest/v1/products?select=...&sku=in.(100Y-JER-001,100Y-HOO-001,100Y-TEE-001)&order=id.asc
export async function fetchFeaturedProducts(skus) {
  const skuList = skus.map(encodeURIComponent).join(',');
  const url =
    `${SUPABASE_URL}/rest/v1/products` +
    `?select=${HOME_PRODUCT_COLUMNS}` +
    `&sku=in.(${skuList})` +
    `&order=id.asc`;

  const res = await fetch(url, { headers: { apikey: SUPABASE_PUBLISHABLE_KEY } });
  if (!res.ok) {
    throw new Error(`Supabase returned HTTP ${res.status}`);
  }
  return res.json(); // always an array; [] if none of the SKUs exist
}
