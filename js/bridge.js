// Wiring only, not an MVVM layer: exposes the ViewModel hooks (native modules)
// to the Views (classic text/babel scripts, which can't use import).
import { useCatalogViewModel } from './viewmodels/CatalogViewModel.js';
import { useProductDetailViewModel } from './viewmodels/ProductDetailViewModel.js';
import { useHomeViewModel } from './viewmodels/HomeViewModel.js';

window.ViewModels = { useCatalogViewModel, useProductDetailViewModel, useHomeViewModel };
