// Router (not an MVVM layer): reads the hash and picks which screen to draw.
// Routes: #/ or no hash → Home, #/browse → Catalog, #/product/:id → Detail, anything else → Home.

function ModulesMissing() {
  return (
    <main className="page">
      <div className="state state-error" role="alert">
        <p>The app's scripts didn't load.</p>
        <p className="muted">
          Serve the folder over HTTP (for example <code>python -m http.server 8000</code>) and
          check that <code>config.js</code> exists next to <code>index.html</code>.
        </p>
      </div>
    </main>
  );
}

function parseRoute(hash) {
  const path = (hash || '').replace(/^#/, '');

  const productMatch = path.match(/^\/product\/([^/]+)\/?$/);
  if (productMatch) return { name: 'product', id: productMatch[1] };

  if (path === '/browse' || path === '/browse/') return { name: 'browse' };

  return { name: 'home' };
}

function renderRoute() {
  const route = parseRoute(window.location.hash);

  let screen;
  if (!window.ViewModels) {
    screen = <ModulesMissing />;
  } else if (route.name === 'product') {
    screen = <ProductDetail key={route.id} productId={route.id} />;
  } else if (route.name === 'browse') {
    screen = <Catalog />;
  } else {
    screen = <Home />;
  }

  appRoot.render(
    <React.Fragment>
      <SiteNav current={route.name} />
      {screen}
    </React.Fragment>
  );
  window.scrollTo(0, 0);
}

const appRoot = ReactDOM.createRoot(document.getElementById('root'));
window.addEventListener('hashchange', renderRoute);
renderRoute();
