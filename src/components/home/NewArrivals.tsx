import { useState } from 'react'
import { products } from '@/data/products'
import { ProductCard } from '@/components/product/ProductCard'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function NewArrivals() {
    const [favoriteIds, setFavoriteIds] = useState<number[]>([])

    const newProducts = products.filter((product) => product.isNew).slice(0, 4)

    const toggleFavorite = (productId: number) => {
        setFavoriteIds((previous) =>
            previous.includes(productId)
                ? previous.filter((id) => id !== productId)
                : [...previous, productId],
        )
    }

    const addToCart = (productId: number, variantId: number) => {
        console.info('Add to cart:', {
            productId,
            variantId,
        })
    }

    return (
        <section aria-label="Новинки" className="page-container py-8 md:py-12">
            <SectionHeading title="Новинки" linkTo="/catalog?new=true" linkLabel="Все новинки" />

            <div className="grid grid-cols-2 gap-3 md:gap-5 xl:grid-cols-4">
                {newProducts.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        isFavorite={favoriteIds.includes(product.id)}
                        onFavoriteToggle={toggleFavorite}
                        onAddToCart={addToCart}
                    />
                ))}
            </div>
        </section>
    )
}
