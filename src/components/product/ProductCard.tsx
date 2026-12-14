import { useState } from 'react'
import { Link } from 'react-router'
import { Icon } from '@/components/ui/Icon'
import { GoldColorSelector } from '@/components/product/GoldColorSelector'
import { goldColors } from '@/config/goldColors'
import { formatPrice } from '@/utils/formatPrice'
import type { Product } from '@/types/product'

interface ProductCardProps {
    product: Product
    isFavorite?: boolean
    onFavoriteToggle?: (productId: number) => void
    onAddToCart?: (productId: number, variantId: number) => void
}

export function ProductCard({
    product,
    isFavorite = false,
    onFavoriteToggle,
    onAddToCart,
}: ProductCardProps) {
    const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0]?.id)

    const variant =
        product.variants.find((item) => item.id === selectedVariantId) ?? product.variants[0]

    if (!variant) {
        return null
    }

    return (
        <article className="group border-border/50 relative flex flex-col border bg-white transition-shadow duration-300 hover:shadow-lg">
            {/* Product image */}
            <div className="relative overflow-hidden">
                <Link
                    to={`/product/${product.slug}`}
                    className="block aspect-square overflow-hidden bg-white"
                >
                    <img
                        src={variant.image}
                        alt={product.name}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain p-4 transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                    />
                </Link>

                {/* New product label */}
                {product.isNew && (
                    <span className="bg-muted text-gold-dark absolute top-3 left-3 px-3 py-1 text-xs tracking-wider uppercase">
                        Новинка
                    </span>
                )}

                {/* Favorites */}
                <button
                    type="button"
                    aria-label={isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
                    aria-pressed={isFavorite}
                    onClick={() => onFavoriteToggle?.(product.id)}
                    className="text-gold-dark hover:bg-muted absolute top-3 right-3 flex size-10 items-center justify-center rounded-full bg-white transition-colors"
                >
                    <Icon name="heart" size={23} fill={isFavorite ? 'currentColor' : 'none'} />
                </button>
            </div>

            {/* Product information */}
            <div className="flex flex-1 flex-col gap-3 p-4 md:p-5">
                <span className="text-secondary text-xs">Арт. {product.article}</span>

                <Link
                    to={`/product/${product.slug}`}
                    className="text-foreground hover:text-gold-dark text-base font-medium md:text-lg"
                >
                    {product.name}
                </Link>

                <p className="text-secondary text-sm">
                    {goldColors[variant.color].label} {product.goldPurity} пробы
                </p>

                {/* Gold color */}
                <GoldColorSelector
                    variants={product.variants}
                    selectedId={variant.id}
                    onChange={setSelectedVariantId}
                />

                {/* Price */}
                <div className="mt-auto pt-2">
                    <span className="text-foreground text-xl font-medium md:text-2xl">
                        {formatPrice(variant.price)}
                    </span>
                </div>

                {/* Add to cart */}
                <button
                    type="button"
                    disabled={!variant.inStock}
                    onClick={() => onAddToCart?.(product.id, variant.id)}
                    className="border-gold text-gold-dark hover:bg-gold-dark flex h-11 w-full items-center justify-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors duration-300 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                    <Icon name="bag" size={19} />

                    {variant.inStock ? 'В корзину' : 'Нет в наличии'}
                </button>
            </div>
        </article>
    )
}
