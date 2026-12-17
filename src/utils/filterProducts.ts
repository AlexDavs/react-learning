import type { Product, ProductVariant } from '@/types/product'
import type { CatalogFilters } from '@/types/catalog'

function filterVariants(variants: ProductVariant[], filters: CatalogFilters): ProductVariant[] {
    return variants.filter((variant) => {
        if (filters.metals.length > 0 && !filters.metals.includes(variant.metal)) {
            return false
        }

        if (filters.purities.length > 0 && !filters.purities.includes(variant.purity)) {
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

function getMinPrice(product: Product): number {
    return Math.min(...product.variants.map((variant) => variant.price))
}

export function filterProducts(products: Product[], filters: CatalogFilters): Product[] {
    const search = filters.search.trim().toLocaleLowerCase('ru-RU')

    const result = products.flatMap((product) => {
        // Категория
        if (filters.category && product.category !== filters.category) {
            return []
        }

        // Новинки
        if (filters.isNew && !product.isNew) {
            return []
        }

        // Поиск
        if (search) {
            const searchableText = [product.name, product.article, product.description]
                .join(' ')
                .toLocaleLowerCase('ru-RU')

            if (!searchableText.includes(search)) {
                return []
            }
        }

        // Камни
        if (filters.stones.length > 0) {
            const matchesStones = filters.stones.some((stone) => {
                if (stone === 'none') {
                    return product.stones.length === 0
                }

                return product.stones.includes(stone)
            })

            if (!matchesStones) {
                return []
            }
        }

        // Коллекции
        if (filters.collections.length > 0) {
            const matchesCollections = filters.collections.some((collection) =>
                product.collections.includes(collection),
            )

            if (!matchesCollections) {
                return []
            }
        }

        // Металл, проба и цена
        const variants = filterVariants(product.variants, filters)

        if (variants.length === 0) {
            return []
        }

        return [
            {
                ...product,
                variants,
            },
        ]
    })

    // Сортировка
    switch (filters.sort) {
        case 'price-asc':
            return result.sort((a, b) => getMinPrice(a) - getMinPrice(b))

        case 'price-desc':
            return result.sort((a, b) => getMinPrice(b) - getMinPrice(a))

        case 'name-asc':
            return result.sort((a, b) => a.name.localeCompare(b.name, 'ru'))

        case 'name-desc':
            return result.sort((a, b) => b.name.localeCompare(a.name, 'ru'))

        case 'newest':
            return result.sort((a, b) => Number(b.isNew) - Number(a.isNew))

        default:
            return result
    }
}
