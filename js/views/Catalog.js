// VIEW — the List screen. Draws whichever state the ViewModel reports.
// View: draws one state. Network calls, state and rules live in the Model and ViewModel.

function Catalog() {
  const vm = window.ViewModels.useCatalogViewModel();

  return (
    <main className="page">
      <header className="page-header">
        <p className="brand">100-Yard Apparel</p>
        <h1>Browse the gear</h1>
        <form
          className="search"
          role="search"
          onSubmit={(e) => { e.preventDefault(); vm.submitSearch(); }}
        >
          <label htmlFor="catalog-search" className="visually-hidden">Search products</label>
          <input
            id="catalog-search"
            type="search"
            placeholder="Search jerseys, hoodies, tees"
            value={vm.searchText}
            onChange={(e) => vm.setSearchText(e.target.value)}
          />
          <button type="submit" className="btn">Search</button>
        </form>
      </header>

      <CatalogBody vm={vm} />
    </main>
  );
}

function CatalogBody({ vm }) {
  if (vm.status === 'loading') {
    return <p className="state" role="status">Loading products…</p>;
  }

  if (vm.status === 'error') {
    return (
      <div className="state state-error" role="alert">
        <p><strong>We couldn't load the products.</strong></p>
        <p className="muted">{vm.errorDetail}</p>
        <button type="button" className="btn" onClick={vm.retry}>Retry</button>
      </div>
    );
  }

  if (vm.status === 'empty') {
    return vm.activeQuery ? (
      <div className="state">
        <p>No products match “{vm.activeQuery}”.</p>
        <button type="button" className="btn btn-secondary" onClick={vm.clearSearch}>
          Show all products
        </button>
      </div>
    ) : (
      <p className="state">The store has no products yet.</p>
    );
  }

  return (
    <ul className="grid">
      {vm.products.map((p) => (
        <li key={p.id} className="card">
          <a className="card-link" href={`#/product/${p.id}`}>
            <img src={p.image_url} alt={p.name} width="400" height="400" loading="lazy" />
            <div className="card-body">
              <p className="card-category">{p.category}</p>
              <h2 className="card-title">{p.name}</h2>
              <p className="card-price">{formatPeso(p.price)}</p>
              <StockBadge status={p.stockStatus} />
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}
