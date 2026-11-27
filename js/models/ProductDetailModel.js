// Model layer: talks to Supabase only. No DOM, no state, no business rules.
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from '../../config.js';

const PRODUCT_COLUMNS = 'id,sku,name,category,price,stock,image_url';

// GET one product by id. Always resolves to an array:
// [row] when found, [] when no row has that id (PostgREST returns 200 [], not 404).
export async function fetchProductById(id) {
  const url =
    `${SUPABASE_URL}/rest/v1/products` +
    `?select=${PRODUCT_COLUMNS}` +
    `&id=eq.${encodeURIComponent(id)}`;

  const res = await fetch(url, {
    headers: { apikey: SUPABASE_PUBLISHABLE_KEY },
  });

  if (!res.ok) {
    throw new Error(`Supabase returned HTTP ${res.status}`);
  }

  return res.json();
}
