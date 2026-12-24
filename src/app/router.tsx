import { createBrowserRouter } from 'react-router';
import { HomePage } from '@/pages/home/HomePage';
import { BookPage, CatalogPage, CheckoutPage, FavoritesPage, NotFoundPage } from './lazyPages';
import { RootLayout } from './RootLayout';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'catalogo', element: <CatalogPage /> },
      { path: 'livro/:id', element: <BookPage /> },
      { path: 'favoritos', element: <FavoritesPage /> },
      { path: 'checkout', element: <CheckoutPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
