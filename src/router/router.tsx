import { createBrowserRouter, Outlet } from 'react-router'

import { MainLayout } from '@/layouts/MainLayout'

import { PageLoader } from '@/components/ui/PageLoader'

import { ErrorPage } from '@/pages/errors/ErrorPage'
import { NotFoundPage } from '@/pages/errors/NotFoundPage'

export const router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout />,
        errorElement: <ErrorPage />,
        HydrateFallback: PageLoader,

        children: [
            {
                element: <Outlet />,
                errorElement: <ErrorPage />,

                children: [
                    {
                        index: true,

                        lazy: async () => {
                            const { HomePage } = await import('@/pages/home/HomePage')

                            return {
                                Component: HomePage,
                            }
                        },
                    },

                    {
                        path: 'catalog',

                        lazy: async () => {
                            const { CatalogPage } = await import('@/pages/catalog/CatalogPage')

                            return {
                                Component: CatalogPage,
                            }
                        },
                    },

                    {
                        path: 'catalog/:categorySlug',

                        lazy: async () => {
                            const { CatalogPage } = await import('@/pages/catalog/CatalogPage')

                            return {
                                Component: CatalogPage,
                            }
                        },
                    },

                    {
                        path: 'product/:slug',

                        lazy: async () => {
                            const { ProductPage } = await import('@/pages/product/ProductPage')

                            return {
                                Component: ProductPage,
                            }
                        },
                    },

                    {
                        path: 'favorites',

                        lazy: async () => {
                            const { FavoritesPage } =
                                await import('@/pages/favorites/FavoritesPage')

                            return {
                                Component: FavoritesPage,
                            }
                        },
                    },

                    {
                        path: 'cart',

                        lazy: async () => {
                            const { CartPage } = await import('@/pages/cart/CartPage')

                            return {
                                Component: CartPage,
                            }
                        },
                    },
                    {
                        path: 'checkout',

                        lazy: async () => {
                            const { CheckoutPage } = await import('@/pages/checkout/CheckoutPage')

                            return {
                                Component: CheckoutPage,
                            }
                        },
                    },

                    {
                        path: '*',
                        element: <NotFoundPage />,
                    },
                ],
            },
        ],
    },
])
