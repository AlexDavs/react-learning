import { useMemo } from 'react'

import { products } from '@/data/products'

import { useCartStore } from '@/stores/useCartStore'

import { getCartItems } from '@/utils/getCartItems'
import { getCartSummary } from '@/utils/getCartSummary'

export function useCart() {
    const items = useCartStore((state) => state.items)

    const addItem = useCartStore((state) => state.addItem)

    const removeItem = useCartStore((state) => state.removeItem)

    const updateQuantity = useCartStore((state) => state.updateQuantity)

    const increaseQuantity = useCartStore((state) => state.increaseQuantity)

    const decreaseQuantity = useCartStore((state) => state.decreaseQuantity)

    const clearCart = useCartStore((state) => state.clearCart)

    const cartItems = useMemo(() => getCartItems(items, products), [items])

    const summary = useMemo(() => getCartSummary(cartItems), [cartItems])

    const unavailableItems = useMemo(() => {
        const availableIds = new Set(cartItems.map((item) => item.id))

        return items.filter((item) => !availableIds.has(item.id))
    }, [items, cartItems])

    return {
        items: cartItems,
        unavailableItems,
        summary,

        isEmpty: items.length === 0,

        addItem,
        removeItem,
        updateQuantity,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
    }
}
