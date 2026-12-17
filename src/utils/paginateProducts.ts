import type { Product } from '@/types/product'
import type { CatalogResult } from '@/types/catalog'

interface PaginatedProducts extends CatalogResult {
    items: Product[]
}

export function paginateProducts(
    products: Product[],
    page: number,
    perPage: number,
): PaginatedProducts {
    const total = products.length
    const lastPage = Math.max(1, Math.ceil(total / perPage))

    const currentPage = Math.min(Math.max(1, page), lastPage)

    const start = (currentPage - 1) * perPage
    const end = start + perPage

    return {
        items: products.slice(start, end),
        total,
        page: currentPage,
        perPage,
        lastPage,
    }
}
