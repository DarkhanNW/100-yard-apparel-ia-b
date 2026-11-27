// VIEW (app shell) — mounts the screen. Routing to Home/Detail is added in later batches.

function ModulesMissing() {
  return (
    <main className="page">
      <div className="state state-error" role="alert">
        <p><strong>The app couldn't start.</strong></p>
        <p className="muted">
          Check that config.js exists next to index.html and that the page is served
          over http://localhost, not opened as a file.
        </p>
      </div>
    </main>
  );
}

const appRoot = ReactDOM.createRoot(document.getElementById('root'));
appRoot.render(window.ViewModels ? <Catalog /> : <ModulesMissing />);
