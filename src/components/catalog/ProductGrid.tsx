import { ProductCard } from '@/components/product/ProductCard'

import type { Product } from '@/types/product'

interface ProductGridProps {
    products: Product[]
}

export function ProductGrid({ products }: ProductGridProps) {
    return (
        <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 md:gap-5 xl:grid-cols-3 2xl:grid-cols-4">
            {products.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    )
}
