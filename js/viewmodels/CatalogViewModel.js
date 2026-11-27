// VIEWMODEL — state, the computed field, and actions for the Catalog (List) screen.
// Consumed by the View as a hook. Never touches the DOM and never calls fetch.
import { fetchProducts } from '../models/CatalogModel.js';

const { useState, useEffect } = React; // React comes from the CDN script tag

// ─── Computed field (YOURS TO WRITE) ──────────────────────────────────────────
// getStockStatus(stock) → 'sold-out' | 'low-stock' | 'in-stock'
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
// ──────────────────────────────────────────────────────────────────────────────

export function useCatalogViewModel() {
  const [searchText, setSearchText] = useState('');   // what's typed in the box
  const [activeQuery, setActiveQuery] = useState(''); // what was actually searched
  const [status, setStatus] = useState('loading');    // 'loading' | 'error' | 'empty' | 'ready'
  const [products, setProducts] = useState([]);
  const [errorDetail, setErrorDetail] = useState('');
  const [attempt, setAttempt] = useState(0);          // bumping this re-runs the load

  useEffect(() => {
    let cancelled = false;
    setStatus('loading');
    setErrorDetail('');

    fetchProducts({ search: activeQuery })
      .then((rows) => {
        if (cancelled) return;
        const withStatus = rows.map((row) => ({
          ...row,
          stockStatus: getStockStatus(row.stock), // the one computed field
        }));
        setProducts(withStatus);
        setStatus(withStatus.length === 0 ? 'empty' : 'ready');
      })
      .catch((err) => {
        if (cancelled) return;
        console.error('Catalog load failed:', err);
        setProducts([]);
        setErrorDetail(err.message);
        setStatus('error');
      });

    return () => { cancelled = true; };
  }, [activeQuery, attempt]);

  function submitSearch() {
    setActiveQuery(searchText.trim());
    setAttempt((n) => n + 1); // re-run even if the same term is searched again
  }

  function clearSearch() {
    setSearchText('');
    setActiveQuery('');
  }

  function retry() {
    setAttempt((n) => n + 1);
  }

  return {
    status, products, errorDetail,
    searchText, setSearchText, activeQuery,
    submitSearch, clearSearch, retry,
  };
}


