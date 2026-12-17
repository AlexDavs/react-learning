import { ProductCard } from '@/components/product/ProductCard'
import { getRelatedProducts } from '@/utils/getRelatedProducts'

import type { Product } from '@/types/product'

interface RelatedProductsProps {
    product: Product
    favoriteIds?: number[]
    onFavoriteToggle?: (productId: number) => void
}

export function RelatedProducts({
    product,
    favoriteIds = [],
    onFavoriteToggle,
}: RelatedProductsProps) {
    const relatedProducts = getRelatedProducts(product)

    if (relatedProducts.length === 0) {
        return null
    }

    return (
        <section
            aria-labelledby="related-products-heading"
            className="border-border/60 mt-12 border-t pt-10 md:mt-16 md:pt-12"
        >
            <div className="mb-6 flex flex-col gap-2 md:mb-8">
                <h2 id="related-products-heading" className="text-2xl font-medium md:text-3xl">
                    Вам также может понравиться
                </h2>

                <p className="text-secondary text-sm md:text-base">
                    Украшения, которые дополнят ваш образ
                </p>
            </div>

            <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 md:gap-5 lg:grid-cols-4">
                {relatedProducts.map((item) => (
                    <ProductCard
                        key={item.id}
                        product={item}
                        isFavorite={favoriteIds.includes(item.id)}
                        onFavoriteToggle={onFavoriteToggle}
                    />
                ))}
            </div>
        </section>
    )
}
