import { Link } from 'react-router'

import { Icon } from '@/components/ui/Icon'
import { metals } from '@/config/metals'
import { formatPrice } from '@/utils/formatPrice'

import type { Product } from '@/types/product'

interface ProductCardProps {
    product: Product
    isFavorite?: boolean
    onFavoriteToggle?: (productId: number) => void
}

export function ProductCard({ product, isFavorite = false, onFavoriteToggle }: ProductCardProps) {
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
        <article className="group border-border/50 relative flex flex-col border bg-white transition-shadow duration-300 hover:shadow-lg">
            <Link to={productPath} className="block aspect-square overflow-hidden bg-white">
                <img
                    src={variant.image}
                    alt={product.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain p-4 transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                />
            </Link>

            {product.isNew && (
                <span className="bg-muted text-gold-dark absolute top-3 left-3 px-3 py-1 text-xs tracking-wider uppercase">
                    Новинка
                </span>
            )}

            <button
                type="button"
                aria-label={isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
                aria-pressed={isFavorite}
                onClick={() => onFavoriteToggle?.(product.id)}
                className="text-gold-dark hover:bg-muted absolute top-3 right-3 flex size-10 items-center justify-center rounded-full bg-white transition-colors"
            >
                <Icon name="heart" size={23} fill={isFavorite ? 'currentColor' : 'none'} />
            </button>

            <div className="flex flex-1 flex-col gap-3 p-4 md:p-5">
                <span className="text-secondary text-xs">Артикул: {product.article}</span>

                <Link
                    to={productPath}
                    className="text-foreground hover:text-gold-dark text-base font-medium md:text-lg"
                >
                    {product.name}
                </Link>

                <p className="text-secondary text-sm">
                    {metals[variant.metal].label} {variant.purity} пробы
                </p>

                <div className="mt-auto pt-3">
                    <p className="text-foreground text-xl font-semibold md:text-2xl">
                        {hasDifferentPrices && (
                            <span className="text-secondary mr-1 text-sm font-normal">от</span>
                        )}

                        {formatPrice(variant.price)}
                    </p>
                </div>

                <Link
                    to={productPath}
                    className="border-gold text-gold-dark hover:bg-gold-dark flex h-11 w-full items-center justify-center gap-2 rounded-full border text-sm transition-colors hover:text-white"
                >
                    Подробнее
                    <Icon name="arrow" size={18} />
                </Link>
            </div>
        </article>
    )
}
