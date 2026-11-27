// ViewModel layer: state, derived values and actions for the Detail screen.
// Consumed as a hook. No DOM access and no direct network calls (the Model does that).
import { fetchProductById } from '../models/ProductDetailModel.js';
import { getStockStatus } from './CatalogViewModel.js'; // the one computed-field function

const { useState, useEffect } = React;

// Product ids are positive integers. Anything else can't match a row,
// so it's "not found" without sending a request (PostgREST would answer 400).
function isValidProductId(id) {
  return typeof id === 'string' && /^[1-9]\d*$/.test(id);
}

export function useProductDetailViewModel(productId) {
  // status: 'loading' | 'error' | 'not-found' | 'ready'
  const [status, setStatus] = useState('loading');
  const [product, setProduct] = useState(null);
  const [errorDetail, setErrorDetail] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;

    if (!isValidProductId(productId)) {
      setProduct(null);
      setStatus('not-found');
      return;
    }

    setStatus('loading');
    setErrorDetail('');

    fetchProductById(productId)
      .then((rows) => {
        if (cancelled) return;
        if (rows.length === 0) {
          setProduct(null);
          setStatus('not-found');
          return;
        }
        const row = rows[0];
        setProduct({ ...row, stockStatus: getStockStatus(row.stock) });
        setStatus('ready');
      })
      .catch((err) => {
        if (cancelled) return;
        console.error('Product detail load failed:', err);
        setErrorDetail(err.message);
        setStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, [productId, attempt]);

  function retry() {
    setAttempt((n) => n + 1);
  }

  return { status, product, errorDetail, requestedId: productId, retry };
}
