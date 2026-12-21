import type { CartItem, CartItemDetails } from '@/types/cart'
import type { Product } from '@/types/product'

export function getCartItems(items: CartItem[], products: Product[]): CartItemDetails[] {
    const productsMap = new Map(products.map((product) => [product.id, product]))

    return items.flatMap((item) => {
        const product = productsMap.get(item.productId)

        if (!product) {
            return []
        }

        const variant = product.variants.find((variant) => variant.id === item.variantId)

        if (!variant) {
            return []
        }

        const unitPrice = variant.price

        return [
            {
                ...item,
                product,
                variant,
                unitPrice,
                totalPrice: unitPrice * item.quantity,
            },
        ]
    })
}
