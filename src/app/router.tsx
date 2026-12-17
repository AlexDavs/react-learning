import { createBrowserRouter } from 'react-router'

import { MainLayout } from '@/layouts/MainLayout'
import { HomePage } from '@/pages/home/HomePage'
import { CatalogPage } from '@/pages/catalog/CatalogPage'
import { ProductPage } from '@/pages/product/ProductPage'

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
