import { Link } from 'react-router'

import { Icon } from '@/components/ui/Icon'
import { OptimizedImage } from '@/components/ui/OptimizedImage'

import { metals } from '@/config/metals'
import { useFavoritesStore } from '@/stores/useFavoritesStore'
import { formatPrice } from '@/utils/formatPrice'

import type { Product } from '@/types/product'

interface ProductCardProps {
    product: Product
}

export function ProductCard({ product }: ProductCardProps) {
    const isFavorite = useFavoritesStore((state) => state.favoriteIds.includes(product.id))

    const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite)

    const variant = product.variants.reduce<Product['variants'][number] | undefined>(
        (cheapest, current) => (!cheapest || current.price < cheapest.price ? current : cheapest),
        undefined,
    )

    if (!variant) {
        return null
    }

    const hasDifferentPrices = product.variants.some((item) => item.price !== variant.price)

    const productPath = `/product/${product.slug}`

    return (
        <article className="group border-border/60 relative flex min-w-0 flex-col overflow-hidden rounded-lg border bg-white transition-shadow duration-300 hover:shadow-lg">
            <div className="relative">
                <Link to={productPath} className="block aspect-square overflow-hidden">
                    <OptimizedImage
                        src={variant.image}
                        alt={product.name}
                        loading="lazy"
                        className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                    />
                </Link>

                {product.isNew && (
                    <span className="bg-muted text-gold-dark absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-medium">
                        Новинка
                    </span>
                )}

                <button
                    type="button"
                    aria-label={isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
                    aria-pressed={isFavorite}
                    onClick={() => toggleFavorite(product.id)}
                    className={`absolute top-3 right-3 flex size-10 cursor-pointer items-center justify-center rounded-full border transition-colors ${
                        isFavorite
                            ? 'border-gold-dark bg-gold-dark text-white'
                            : 'border-border text-gold-dark hover:bg-muted bg-white'
                    }`}
                >
                    <Icon name="heart" size={20} />
                </button>
            </div>

            <div className="flex flex-1 flex-col p-4">
                <span className="text-secondary mb-2 text-xs">Артикул: {product.article}</span>

                <Link
                    to={productPath}
                    className="text-foreground hover:text-gold-dark font-medium transition-colors"
                >
                    {product.name}
                </Link>

                <p className="text-secondary mt-2 text-sm">
                    {metals[variant.metal].label} {variant.purity} пробы
                </p>

                <div className="mt-auto pt-4">
                    <p className="text-gold-dark text-lg font-semibold md:text-xl">
                        {hasDifferentPrices && 'от '}
                        {formatPrice(variant.price)}
                    </p>

                    <Link
                        to={productPath}
                        className="border-border/60 text-gold-dark hover:text-dark mt-4 flex items-center justify-between border-t pt-3 text-sm font-medium transition-colors"
                    >
                        Подробнее
                        <Icon name="arrow" size={18} />
                    </Link>
                </div>
            </div>
        </article>
    )
}
