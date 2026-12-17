import { ProductCard } from '@/components/product/ProductCard'

import type { Product } from '@/types/product'

interface ProductGridProps {
    products: Product[]
    favoriteIds?: number[]
    onFavoriteToggle?: (productId: number) => void
}

export function ProductGrid({ products, favoriteIds = [], onFavoriteToggle }: ProductGridProps) {
    return (
        <div className="grid grid-cols-2 gap-3 md:gap-5 xl:grid-cols-3">
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    isFavorite={favoriteIds.includes(product.id)}
                    onFavoriteToggle={onFavoriteToggle}
                />
            ))}
        </div>
    )
}
