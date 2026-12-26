import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import { CART_MIN_QUANTITY, CART_MAX_QUANTITY } from '@/config/cart'

import { getCartItemId } from '@/utils/getCartItemId'

import type { CartItem, AddCartItem } from '@/types/cart'

interface CartState {
    items: CartItem[]

    addItem: (item: AddCartItem) => void
    removeItem: (itemId: string) => void
    updateQuantity: (itemId: string, quantity: number) => void
    increaseQuantity: (itemId: string) => void
    decreaseQuantity: (itemId: string) => void
    clearCart: () => void
}

function normalizeQuantity(quantity: number): number {
    return Math.min(CART_MAX_QUANTITY, Math.max(CART_MIN_QUANTITY, Math.trunc(quantity)))
}

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            items: [],

            addItem: (item) => {
                const requestedQuantity = item.quantity ?? 1

                if (!Number.isFinite(requestedQuantity) || requestedQuantity < 1) {
                    return
                }

                const id = getCartItemId(item.productId, item.variantId, item.size)

                const quantity = normalizeQuantity(requestedQuantity)

                set((state) => {
                    const existingItem = state.items.find((cartItem) => cartItem.id === id)

                    if (existingItem) {
                        return {
                            items: state.items.map((cartItem) =>
                                cartItem.id === id
                                    ? {
                                          ...cartItem,
                                          quantity: normalizeQuantity(cartItem.quantity + quantity),
                                      }
                                    : cartItem,
                            ),
                        }
                    }

                    return {
                        items: [
                            ...state.items,
                            {
                                id,
                                productId: item.productId,
                                variantId: item.variantId,
                                size: item.size,
                                quantity,
                            },
                        ],
                    }
                })
            },

            removeItem: (itemId) =>
                set((state) => ({
                    items: state.items.filter((item) => item.id !== itemId),
                })),

            updateQuantity: (itemId, quantity) => {
                if (!Number.isFinite(quantity)) {
                    return
                }

                set((state) => ({
                    items: state.items.map((item) =>
                        item.id === itemId
                            ? {
                                  ...item,
                                  quantity: normalizeQuantity(quantity),
                              }
                            : item,
                    ),
                }))
            },

            increaseQuantity: (itemId) => {
                const item = get().items.find((item) => item.id === itemId)

                if (!item) {
                    return
                }

                get().updateQuantity(itemId, item.quantity + 1)
            },

            decreaseQuantity: (itemId) => {
                const item = get().items.find((item) => item.id === itemId)

                if (!item) {
                    return
                }

                get().updateQuantity(itemId, item.quantity - 1)
            },

            clearCart: () => set({ items: [] }),
        }),
        {
            name: 'zolotoydar-cart',
            version: 1,

            partialize: (state) => ({
                items: state.items,
            }),
        },
    ),
)
