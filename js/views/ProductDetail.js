// View layer: draws one state of the Detail screen.
// VIEW: draws one state of the Detail screen. Reads everything from the ViewModel hook.

const DETAIL_AVAILABILITY_TEXT = {
  'in-stock': 'In stock and ready to ship.',
  'low-stock': 'Almost gone, only a few left.',
  'sold-out': 'Sold out. Check back for a restock.',
};

function ProductDetail({ productId }) {
  const vm = window.ViewModels.useProductDetailViewModel(productId);

  return (
    <main className="detail-page">
      <a className="detail-back" href="#/browse">&larr; Back to browse</a>
      <ProductDetailBody vm={vm} />
    </main>
  );
}

function ProductDetailBody({ vm }) {
  if (vm.status === 'loading') {
    return <p className="detail-state">Loading product…</p>;
  }

  if (vm.status === 'error') {
    return (
      <div className="detail-state detail-state--error" role="alert">
        <p>We couldn't load this product. Check your connection and try again.</p>
        {vm.errorDetail && <p className="detail-state__detail">{vm.errorDetail}</p>}
        <button type="button" className="detail-button" onClick={vm.retry}>
          Retry
        </button>
      </div>
    );
  }

  if (vm.status === 'not-found') {
    return (
      <div className="detail-state">
        <h1 className="detail-state__title">Product not found</h1>
        <p>
          There's no product with id "{vm.requestedId}". The link may be wrong, or
          the item was removed.
        </p>
        <a className="detail-button" href="#/browse">Browse all products</a>
      </div>
    );
  }

  const p = vm.product;
  return (
    <article className="detail-card">
      <img className="detail-card__image" src={p.image_url} alt={p.name} />
      <div className="detail-card__info">
        <p className="detail-card__category">{p.category}</p>
        <h1 className="detail-card__name">{p.name}</h1>
        <p className="detail-card__price">{formatPeso(p.price)}</p>
        <StockBadge status={p.stockStatus} />
        <p className="detail-card__availability">
          {DETAIL_AVAILABILITY_TEXT[p.stockStatus]}
        </p>
        <p className="detail-card__sku">SKU: {p.sku}</p>
      </div>
    </article>
  );
}
