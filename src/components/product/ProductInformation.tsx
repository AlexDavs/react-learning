import { MetalSelector } from '@/components/product/MetalSelector'
import { PuritySelector } from '@/components/product/PuritySelector'
import { GoldColorSelector } from '@/components/product/GoldColorSelector'
import { RingSizeSelector } from '@/components/product/RingSizeSelector'
import { ProductPrice } from '@/components/product/ProductPrice'
import { Icon } from '@/components/ui/Icon'

import type { Product, ProductVariant, MetalType, GoldColor } from '@/types/product'

interface ProductInformationProps {
    product: Product
    variant: ProductVariant

    availableMetals: MetalType[]
    availablePurities: number[]
    availableGoldColors: GoldColor[]

    ringSize: number | null
    requiresRingSize: boolean
    isFavorite: boolean

    onMetalChange: (metal: MetalType) => void
    onPurityChange: (purity: number) => void
    onGoldColorChange: (color: GoldColor) => void
    onRingSizeChange: (size: number) => void
    onFavoriteToggle: () => void
    onOrder: () => void
}

export function ProductInformation({
    product,
    variant,
    availableMetals,
    availablePurities,
    availableGoldColors,
    ringSize,
    requiresRingSize,
    isFavorite,
    onMetalChange,
    onPurityChange,
    onGoldColorChange,
    onRingSizeChange,
    onFavoriteToggle,
    onOrder,
}: ProductInformationProps) {
    const canOrder = !requiresRingSize || ringSize !== null

    return (
        <div className="flex min-w-0 flex-col gap-6">
            {/* Название изделия */}
            <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-3">
                    <p className="text-secondary text-sm">Артикул: {product.article}</p>

                    {product.isNew && (
                        <span className="bg-muted text-gold-dark rounded-full px-3 py-1 text-xs">
                            Новинка
                        </span>
                    )}
                </div>

                <h1 className="text-3xl leading-tight font-medium md:text-4xl">{product.name}</h1>
            </div>

            {/* Стоимость */}
            <ProductPrice price={variant.price} />

            {/* Выбор характеристик */}
            <div className="border-border/60 flex flex-col gap-6 border-y py-6">
                <MetalSelector
                    options={availableMetals}
                    value={variant.metal}
                    onChange={onMetalChange}
                />

                <PuritySelector
                    options={availablePurities}
                    value={variant.purity}
                    onChange={onPurityChange}
                />

                {variant.metal === 'gold' && (
                    <GoldColorSelector
                        options={availableGoldColors}
                        value={variant.color}
                        onChange={onGoldColorChange}
                    />
                )}

                {requiresRingSize && (
                    <RingSizeSelector value={ringSize} onChange={onRingSizeChange} />
                )}
            </div>

            {/* Управление заказом */}
            <div className="flex flex-col gap-3">
                <div className="flex gap-3">
                    <button
                        type="button"
                        disabled={!canOrder}
                        onClick={onOrder}
                        className="bg-gold-dark hover:bg-dark-light min-h-13 flex-1 rounded-full px-5 py-3 text-sm font-medium text-white transition-colors disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        Добавить в корзину
                    </button>

                    <button
                        type="button"
                        aria-label={isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
                        aria-pressed={isFavorite}
                        onClick={onFavoriteToggle}
                        className={`flex size-13 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            isFavorite
                                ? 'border-gold-dark bg-gold-dark text-white'
                                : 'border-border text-gold-dark hover:bg-muted'
                        }`}
                    >
                        <Icon name="heart" size={24} />
                    </button>
                </div>

                {!canOrder && (
                    <p className="text-secondary text-sm">
                        Для заказа изделия необходимо выбрать размер кольца.
                    </p>
                )}
            </div>

            {/* Преимущества */}
            <div className="bg-muted grid gap-4 rounded-lg p-5 sm:grid-cols-2">
                <div className="flex items-center gap-3">
                    <span className="text-gold-dark shrink-0">
                        <Icon name="gem" size={26} />
                    </span>

                    <span className="text-sm">Индивидуальное изготовление</span>
                </div>

                <div className="flex items-center gap-3">
                    <span className="text-gold-dark shrink-0">
                        <Icon name="shield" size={26} />
                    </span>

                    <span className="text-sm">Гарантия качества</span>
                </div>

                <div className="flex items-center gap-3">
                    <span className="text-gold-dark shrink-0">
                        <Icon name="gift" size={26} />
                    </span>

                    <span className="text-sm">Фирменная упаковка</span>
                </div>

                <div className="flex items-center gap-3">
                    <span className="text-gold-dark shrink-0">
                        <Icon name="truck" size={26} />
                    </span>

                    <span className="text-sm">Доставка изделий</span>
                </div>
            </div>
        </div>
    )
}
