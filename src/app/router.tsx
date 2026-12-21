import { createBrowserRouter } from 'react-router'

import { MainLayout } from '@/layouts/MainLayout'
import { HomePage } from '@/pages/home/HomePage'
import { CatalogPage } from '@/pages/catalog/CatalogPage'
import { ProductPage } from '@/pages/product/ProductPage'
import { FavoritesPage } from '@/pages/favorites/FavoritesPage'
import { CartPage } from '@/pages/cart/CartPage'

export const router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: <HomePage />,
            },
            {
                path: 'catalog',
                element: <CatalogPage />,
            },
            {
                path: 'catalog/:categorySlug',
                element: <CatalogPage />,
            },
            {
                path: 'favorites',
                element: <FavoritesPage />,
            },
            {
                path: 'cart',
                element: <CartPage />,
            },
            {
                path: '*',
                element: <div className="page-container py-12">Страница в разработке</div>,
            },
            {
                path: 'product/:slug',
                element: <ProductPage />,
            },
        ],
    },
])
