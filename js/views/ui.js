// VIEW helpers shared by every screen. Presentation only: no fetch, no state, no rules.

function formatPeso(value) {
  return new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' })
    .format(Number(value));
}

// Draws the computed field. The ViewModel decides the status; this only picks a label.
function StockBadge({ status }) {
  if (status === 'sold-out') return <span className="badge badge-sold-out">Sold out</span>;
  if (status === 'low-stock') return <span className="badge badge-low">Low stock</span>;
  return null;
}

function SiteNav({ current }) {
  return (
    <nav className="site-nav" aria-label="Main">
      <a className="site-nav-brand" href="#/" aria-current={current === 'home' ? 'page' : undefined}>100-Yard Apparel</a>
      <a className="site-nav-link" href="#/browse" aria-current={current === 'browse' ? 'page' : undefined}>Browse</a>
    </nav>
  );
}