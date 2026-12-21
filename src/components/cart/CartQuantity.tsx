import { CART_MIN_QUANTITY, CART_MAX_QUANTITY } from '@/config/cart'

interface CartQuantityProps {
    quantity: number
    onIncrease: () => void
    onDecrease: () => void
}

export function CartQuantity({ quantity, onIncrease, onDecrease }: CartQuantityProps) {
    const buttonClass =
        'text-foreground hover:bg-muted hover:text-gold-dark flex size-10 cursor-pointer items-center justify-center text-xl transition-colors disabled:cursor-not-allowed disabled:opacity-30'

    return (
        <div className="border-border inline-flex shrink-0 items-center overflow-hidden rounded-md border bg-white">
            <button
                type="button"
                onClick={onDecrease}
                disabled={quantity <= CART_MIN_QUANTITY}
                aria-label="Уменьшить количество"
                className={buttonClass}
            >
                −
            </button>

            <span
                aria-live="polite"
                className="min-w-10 text-center text-sm font-medium tabular-nums"
            >
                {quantity}
            </span>

            <button
                type="button"
                onClick={onIncrease}
                disabled={quantity >= CART_MAX_QUANTITY}
                aria-label="Увеличить количество"
                className={buttonClass}
            >
                +
            </button>
        </div>
    )
}
