// View layer (classic text/babel script; globals shared with the other Views).
// VIEW: draws one state of the Home screen. Network calls, state and rules live in the Model and ViewModel.

function Home() {
  const vm = window.ViewModels.useHomeViewModel();

  return (
    <main className="page">
      <section className="home-hero">
        <p className="home-kicker">Built for the Bowl</p>
        <h1 className="home-title">NFL jerseys, hoodies and game-day tees for Filipino fans.</h1>
        <a className="btn home-cta" href="#/browse">Browse all products</a>
      </section>

      <section aria-labelledby="home-featured-heading">
        <h2 id="home-featured-heading" className="home-featured-heading">Featured</h2>
        <HomeBody vm={vm} />
      </section>
    </main>
  );
}

function HomeBody({ vm }) {
  if (vm.status === 'loading') {
    return <p className="state" role="status">Loading featured products…</p>;
  }

  if (vm.status === 'error') {
    return (
      <div className="state state-error" role="alert">
        <p>We couldn't load the featured products. Check your connection and try again.</p>
        {vm.errorDetail && <p className="muted">{vm.errorDetail}</p>}
        <button type="button" className="btn" onClick={vm.retry}>Retry</button>
      </div>
    );
  }

  if (vm.status === 'empty') {
    return (
      <div className="state">
        <p>No featured products found. We looked for SKUs {vm.featuredSkus.join(', ')}.</p>
        <a className="btn btn-secondary" href="#/browse">Browse all products</a>
      </div>
    );
  }

  return (
    <ul className="grid">
      {vm.products.map((p) => (
        <FeaturedCard key={p.id} product={p} />
      ))}
    </ul>
  );
}

function FeaturedCard({ product }) {
  return (
    <li className="card">
      <a className="card-link" href={`#/product/${product.id}`}>
        <img src={product.image_url} alt={product.name} loading="lazy" />
        <div className="card-body">
          <p className="muted">{product.category}</p>
          <h3>{product.name}</h3>
          <p>{formatPeso(product.price)}</p>
          <StockBadge status={product.stockStatus} />
        </div>
      </a>
    </li>
  );
}
