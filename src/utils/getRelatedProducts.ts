import { products } from '@/data/products'
import type { Product } from '@/types/product'

export function getRelatedProducts(product: Product, limit = 4): Product[] {
    const productMetals = new Set(product.variants.map((variant) => variant.metal))

    return products
        .filter((item) => item.id !== product.id)
        .map((item) => {
            let score = 0

            // Совпадение категории
            if (item.category === product.category) {
                score += 10
            }

            // Совпадение коллекций
            const matchingCollections = item.collections.filter((collection) =>
                product.collections.includes(collection),
            )

            score += matchingCollections.length * 5

            // Совпадение драгоценных камней
            const matchingStones = item.stones.filter((stone) => product.stones.includes(stone))

            score += matchingStones.length * 3

            // Совпадение металлов
            const itemMetals = new Set(item.variants.map((variant) => variant.metal))

            for (const metal of itemMetals) {
                if (productMetals.has(metal)) {
                    score += 1
                }
            }

            return {
                product: item,
                score,
            }
        })
        .filter((item) => item.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, limit)
        .map((item) => item.product)
}
