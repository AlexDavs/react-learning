import { CATALOG_MIN_PRICE, CATALOG_PRICE_STEP } from '@/config/catalog'

import type { Product } from '@/types/product'

export function getPriceRange(products: Product[]) {
    const min = CATALOG_MIN_PRICE

    let max = min + CATALOG_PRICE_STEP

    for (const product of products) {
        for (const variant of product.variants) {
            max = Math.max(max, variant.price)
        }
    }

    return {
        min,
        max: Math.ceil(max / CATALOG_PRICE_STEP) * CATALOG_PRICE_STEP,
    }
}
