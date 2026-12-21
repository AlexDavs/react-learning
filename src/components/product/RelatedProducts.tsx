import { ProductCard } from '@/components/product/ProductCard'

import { getRelatedProducts } from '@/utils/getRelatedProducts'

import type { Product } from '@/types/product'

interface RelatedProductsProps {
    product: Product
}

export function RelatedProducts({ product }: RelatedProductsProps) {
    const relatedProducts = getRelatedProducts(product)

    if (!relatedProducts.length) {
        return null
    }

    return (
        <section
            aria-labelledby="related-products-heading"
            className="border-border/60 mt-6 border-t pt-8 md:mt-8 md:pt-10"
        >
            <div className="mb-6">
                <h2 id="related-products-heading" className="text-2xl font-medium md:text-3xl">
                    Вам также может понравиться
                </h2>

                <p className="text-secondary mt-2 text-sm md:text-base">
                    Украшения, которые дополнят ваш образ
                </p>
            </div>

            <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 md:gap-5 lg:grid-cols-4">
                {relatedProducts.map((item) => (
                    <ProductCard key={item.id} product={item} />
                ))}
            </div>
        </section>
    )
}
