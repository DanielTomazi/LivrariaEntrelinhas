import { lazy } from 'react';

// Páginas secundárias carregadas sob demanda: cada uma vira um arquivo JS separado no build
export const CatalogPage = lazy(() => import('@/pages/catalog/CatalogPage'));
export const BookPage = lazy(() => import('@/pages/book/BookPage'));
export const FavoritesPage = lazy(() => import('@/pages/favorites/FavoritesPage'));
export const CheckoutPage = lazy(() => import('@/pages/checkout/CheckoutPage'));
export const NotFoundPage = lazy(() => import('@/pages/not-found/NotFoundPage'));
