import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

import { sitemapPlugin } from './plugins/sitemap.ts'

import { categories } from './src/data/categories.ts'
import { products } from './src/data/products.ts'

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), 'VITE_')

    const routes = [
        '/',
        '/catalog',

        ...categories.map((category) => `/catalog/${category.slug}`),

        ...products
            .filter((product) => product.variants.length > 0)
            .map((product) => `/product/${product.slug}`),
    ]

    return {
        plugins: [
            react(),
            tailwindcss(),

            sitemapPlugin({
                siteUrl: env.VITE_SITE_URL || '',
                indexable: env.VITE_SITE_INDEXABLE === 'true',
                routes,
            }),
        ],

        resolve: {
            alias: {
                '@': fileURLToPath(new URL('./src', import.meta.url)),
            },
        },
    }
})
