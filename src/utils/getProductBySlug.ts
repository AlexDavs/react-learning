import { products } from '@/data/products'
import type { Product } from '@/types/product'

export function getProductBySlug(slug: string): Product | undefined {
    return products.find((product) => product.slug === slug)
}
