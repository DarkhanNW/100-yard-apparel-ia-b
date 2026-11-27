// MODEL — talks to Supabase. No DOM, no React state, no business rules.
// This is the only file that builds a Supabase request URL.
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from '../../config.js';

const PRODUCTS_ENDPOINT = `${SUPABASE_URL}/rest/v1/products`;
const LIST_COLUMNS = 'id,sku,name,category,price,stock,image_url';

// Returns an array of product rows (possibly empty). Throws if the request fails.
export async function fetchProducts({ search = '' } = {}) {
  const params = [`select=${LIST_COLUMNS}`, 'order=id.asc'];

  const term = search.trim();
  if (term) {
    // Query parameter: case-insensitive "name contains term".
    params.push(`name=ilike.*${encodeURIComponent(term)}*`);
  }

  const res = await fetch(`${PRODUCTS_ENDPOINT}?${params.join('&')}`, {
    headers: { apikey: SUPABASE_PUBLISHABLE_KEY },
  });

  if (!res.ok) {
    throw new Error(`Supabase returned HTTP ${res.status}`);
  }
  return res.json();
}
