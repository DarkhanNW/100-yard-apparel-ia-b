// App entry + hash router. Not a layer: it only decides which View to render.
// No component state: the current route is read from location.hash on every change.

function ModulesMissing() {
  return (
    <main className="detail-page">
      <p className="detail-state" role="alert">
        The app's modules didn't load. Serve this folder over HTTP
        (e.g. <code>python -m http.server 8000</code>) instead of opening the file directly.
      </p>
    </main>
  );
}

function parseRoute(hash) {
  const productMatch = hash.match(/^#\/product\/([^/]+)\/?$/);
  if (productMatch) {
    return { name: 'product', id: decodeURIComponent(productMatch[1]) };
  }
  // '#/browse', '#/', '' and anything unknown → Catalog (Home comes in batch 4).
  return { name: 'catalog' };
}

const appRoot = ReactDOM.createRoot(document.getElementById('root'));

function renderRoute() {
  if (!window.ViewModels) {
    appRoot.render(<ModulesMissing />);
    return;
  }

  const route = parseRoute(window.location.hash);

  if (route.name === 'product') {
    // key resets the Detail hook's state when moving between products
    appRoot.render(<ProductDetail key={route.id} productId={route.id} />);
  } else {
    appRoot.render(<Catalog />);
  }

  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', renderRoute);
renderRoute();
