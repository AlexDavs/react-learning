import { formatPrice } from '@/utils/formatPrice'

interface ProductPriceProps {
    price: number
}

export function ProductPrice({ price }: ProductPriceProps) {
    return (
        <div className="flex flex-col gap-2">
            <p aria-live="polite" className="text-gold-dark text-3xl font-semibold md:text-4xl">
                {formatPrice(price)}
            </p>

            <p className="text-secondary text-sm">Изготавливается на заказ</p>
        </div>
    )
}
