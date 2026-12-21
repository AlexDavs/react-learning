import { Link } from 'react-router'

import { Icon } from '@/components/ui/Icon'
import { CartQuantity } from '@/components/cart/CartQuantity'

import { metals } from '@/config/metals'
import { goldColors } from '@/config/goldColors'

import { formatPrice } from '@/utils/formatPrice'

import type { CartItemDetails } from '@/types/cart'

interface CartItemProps {
    item: CartItemDetails
    onIncrease: () => void
    onDecrease: () => void
    onRemove: () => void
}

export function CartItem({ item, onIncrease, onDecrease, onRemove }: CartItemProps) {
    const { product, variant } = item

    const productPath = `/product/${product.slug}`

    const metalName = metals[variant.metal].label

    const colorName = variant.metal === 'gold' ? goldColors[variant.color].label : null

    return (
        <article className="border-border/60 relative grid grid-cols-[96px_minmax(0,1fr)] gap-4 border-b py-6 sm:grid-cols-[140px_minmax(0,1fr)] sm:gap-6 xl:grid-cols-[140px_minmax(0,1fr)_auto]">
            <Link
                to={productPath}
                className="border-border/50 flex aspect-square items-center justify-center overflow-hidden rounded-lg border bg-white"
            >
                <img
                    src={variant.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-contain p-2 transition-transform duration-300 hover:scale-105"
                />
            </Link>

            <div className="min-w-0 pr-6">
                <p className="text-secondary text-xs">Артикул: {product.article}</p>

                <Link
                    to={productPath}
                    className="text-foreground hover:text-gold-dark mt-2 inline-block text-base font-semibold transition-colors md:text-lg"
                >
                    {product.name}
                </Link>

                <div className="text-secondary mt-3 space-y-1 text-sm">
                    <p>
                        {metalName}, {variant.purity} проба
                    </p>

                    {colorName && <p>{colorName}</p>}

                    {item.size !== null && <p>Размер: {item.size.toLocaleString('ru-RU')}</p>}
                </div>

                <p className="text-gold-dark mt-3 text-xs">Изготавливается на заказ</p>
            </div>

            <div className="col-span-2 flex flex-wrap items-center justify-between gap-4 xl:col-span-1 xl:flex-col xl:items-end xl:justify-center xl:pr-8">
                <div>
                    <p className="text-secondary text-xs">Цена за изделие</p>

                    <p className="text-foreground mt-1 text-sm font-medium">
                        {formatPrice(item.unitPrice)}
                    </p>
                </div>

                <CartQuantity
                    quantity={item.quantity}
                    onIncrease={onIncrease}
                    onDecrease={onDecrease}
                />

                <p className="text-gold-dark text-lg font-semibold whitespace-nowrap">
                    {formatPrice(item.totalPrice)}
                </p>
            </div>

            <button
                type="button"
                onClick={onRemove}
                aria-label={`Удалить ${product.name} из корзины`}
                title="Удалить изделие"
                className="text-secondary hover:text-danger hover:bg-muted absolute top-5 right-0 flex size-8 cursor-pointer items-center justify-center rounded-full transition-colors"
            >
                <Icon name="close" size={18} />
            </button>
        </article>
    )
}
