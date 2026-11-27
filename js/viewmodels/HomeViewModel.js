// ViewModel layer: state, derived values and actions for the Home screen.
// Consumed as a hook. Never touches the DOM or makes requests (the Model does that).
import { fetchFeaturedProducts } from '../models/HomeModel.js';
import { getStockStatus } from './CatalogViewModel.js'; // the one computed-field helper

// Which products Home features: one per category, picked by SKU so it
// doesn't depend on identity ids.
export const FEATURED_SKUS = ['100Y-JER-001', '100Y-HOO-001', '100Y-TEE-001'];

export function useHomeViewModel() {
  const { useState, useEffect, useCallback } = React;

  const [status, setStatus] = useState('loading'); // 'loading' | 'error' | 'empty' | 'ready'
  const [products, setProducts] = useState([]);
  const [errorDetail, setErrorDetail] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setStatus('loading');
    setErrorDetail('');

    fetchFeaturedProducts(FEATURED_SKUS)
      .then((rows) => {
        if (cancelled) return;
        const withStockStatus = rows.map((row) => ({
          ...row,
          stockStatus: getStockStatus(row.stock),
        }));
        setProducts(withStockStatus);
        setStatus(withStockStatus.length === 0 ? 'empty' : 'ready');
      })
      .catch((err) => {
        if (cancelled) return;
        console.error('Home featured load failed:', err);
        setProducts([]);
        setErrorDetail(err.message);
        setStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, [attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  return { status, products, errorDetail, featuredSkus: FEATURED_SKUS, retry };
}
