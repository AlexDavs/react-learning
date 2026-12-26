import type { Product, ProductVariant } from '@/types/product'

export interface CartItem {
    id: string
    productId: number
    variantId: number
    size: number | null
    quantity: number
}

export interface AddCartItem {
    productId: number
    variantId: number
    size: number | null
    quantity?: number
}

export interface CartItemDetails extends CartItem {
    product: Product
    variant: ProductVariant
    unitPrice: number
    totalPrice: number
}

export interface CartSummary {
    itemsCount: number
    totalQuantity: number
    subtotal: number
    total: number
}
