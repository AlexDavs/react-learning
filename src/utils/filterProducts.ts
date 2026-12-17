import type { CatalogFilters } from '@/types/catalog'

import type { Product, ProductVariant } from '@/types/product'

function filterVariants(variants: ProductVariant[], filters: CatalogFilters): ProductVariant[] {
    return variants.filter((variant) => {
        if (filters.metals.length && !filters.metals.includes(variant.metal)) {
            return false
        }

        if (filters.purities.length && !filters.purities.includes(variant.purity)) {
            return false
        }

        if (filters.minPrice !== null && variant.price < filters.minPrice) {
            return false
        }

        if (filters.maxPrice !== null && variant.price > filters.maxPrice) {
            return false
        }

        return true
    })
}

function getProductMinPrice(product: Product): number {
    return Math.min(...product.variants.map((variant) => variant.price))
}

export function filterProducts(products: Product[], filters: CatalogFilters): Product[] {
    const search = filters.search.trim().toLocaleLowerCase('ru-RU')

    const filtered = products.flatMap((product) => {
        if (filters.category && product.category !== filters.category) {
            return []
        }

        if (filters.isNew && !product.isNew) {
            return []
        }

        if (search) {
            const searchable = [product.name, product.article, product.description]
                .join(' ')
                .toLocaleLowerCase('ru-RU')

            if (!searchable.includes(search)) {
                return []
            }
        }

        const variants = filterVariants(product.variants, filters)

        if (!variants.length) {
            return []
        }

        return [
            {
                ...product,
                variants,
            },
        ]
    })

    switch (filters.sort) {
        case 'price-asc':
            return filtered.sort((a, b) => getProductMinPrice(a) - getProductMinPrice(b))

        case 'price-desc':
            return filtered.sort((a, b) => getProductMinPrice(b) - getProductMinPrice(a))

        case 'name-asc':
            return filtered.sort((a, b) => a.name.localeCompare(b.name, 'ru'))

        case 'name-desc':
            return filtered.sort((a, b) => b.name.localeCompare(a.name, 'ru'))

        case 'newest':
            return filtered.sort((a, b) => Number(b.isNew) - Number(a.isNew))

        default:
            return filtered
    }
}
