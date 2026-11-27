// Wiring, not a layer: exposes the ViewModel hooks to the classic text/babel View scripts.
import { useCatalogViewModel } from './viewmodels/CatalogViewModel.js';
import { useProductDetailViewModel } from './viewmodels/ProductDetailViewModel.js';

window.ViewModels = { useCatalogViewModel, useProductDetailViewModel };
