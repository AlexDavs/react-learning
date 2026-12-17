import { useState } from 'react'

import { ProductCard } from '@/components/product/ProductCard'
import { SectionHeading } from '@/components/ui/SectionHeading'

import { products } from '@/data/products'

export function NewArrivals() {
    const [favoriteIds, setFavoriteIds] = useState<number[]>([])

    const newProducts = products.filter((product) => product.isNew).slice(0, 4)

    function toggleFavorite(productId: number) {
        setFavoriteIds((current) =>
            current.includes(productId)
                ? current.filter((id) => id !== productId)
                : [...current, productId],
        )
    }

    return (
        <section className="page-container py-8 md:py-12">
            <SectionHeading title="Новинки" linkTo="/catalog?new=true" linkLabel="Все новинки" />

            <div className="grid grid-cols-2 gap-3 md:gap-5 xl:grid-cols-4">
                {newProducts.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        isFavorite={favoriteIds.includes(product.id)}
                        onFavoriteToggle={toggleFavorite}
                    />
                ))}
            </div>
        </section>
    )
}
