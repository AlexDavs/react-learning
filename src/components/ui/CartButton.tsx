import { Link } from 'react-router'

import { Icon } from '@/components/ui/Icon'

import { useCartStore } from '@/stores/useCartStore'

export function CartButton() {
    const count = useCartStore((state) =>
        state.items.reduce((total, item) => total + item.quantity, 0),
    )

    return (
        <Link
            to="/cart"
            aria-label={`Корзина: ${count}`}
            title="Корзина"
            className="text-foreground hover:bg-muted hover:text-gold relative flex size-9 shrink-0 items-center justify-center rounded-full transition-colors duration-300 sm:size-10"
        >
            <Icon name="bag" size={24} />

            {count > 0 && (
                <span
                    aria-hidden="true"
                    className="bg-gold-dark absolute top-0 right-0 flex h-4.5 min-w-4.5 items-center justify-center rounded-full px-1 text-[10px] leading-none font-semibold text-white"
                >
                    {count > 99 ? '99+' : count}
                </span>
            )}
        </Link>
    )
}
