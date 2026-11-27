// WIRING (not a layer). The JSX Views run through in-browser Babel as classic
// scripts, so they can't `import`. This module hands them the ViewModel hooks.
import { useCatalogViewModel } from './viewmodels/CatalogViewModel.js';

window.ViewModels = { useCatalogViewModel };
