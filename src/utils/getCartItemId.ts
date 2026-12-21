export function getCartItemId(productId: number, variantId: number, size: number | null): string {
    return `${productId}:${variantId}:${size ?? 'none'}`
}
