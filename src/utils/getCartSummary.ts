import type { CartItemDetails, CartSummary } from '@/types/cart'

export function getCartSummary(items: CartItemDetails[]): CartSummary {
    const totalQuantity = items.reduce((total, item) => total + item.quantity, 0)

    const subtotal = items.reduce((total, item) => total + item.totalPrice, 0)

    return {
        itemsCount: items.length,
        totalQuantity,
        subtotal,
        total: subtotal,
    }
}
