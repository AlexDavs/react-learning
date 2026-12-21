import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface FavoritesState {
    favoriteIds: number[]

    addFavorite: (productId: number) => void
    removeFavorite: (productId: number) => void
    toggleFavorite: (productId: number) => void
    clearFavorites: () => void
}

export const useFavoritesStore = create<FavoritesState>()(
    persist(
        (set) => ({
            favoriteIds: [],

            addFavorite: (productId) =>
                set((state) => ({
                    favoriteIds: state.favoriteIds.includes(productId)
                        ? state.favoriteIds
                        : [...state.favoriteIds, productId],
                })),

            removeFavorite: (productId) =>
                set((state) => ({
                    favoriteIds: state.favoriteIds.filter((id) => id !== productId),
                })),

            toggleFavorite: (productId) =>
                set((state) => ({
                    favoriteIds: state.favoriteIds.includes(productId)
                        ? state.favoriteIds.filter((id) => id !== productId)
                        : [...state.favoriteIds, productId],
                })),

            clearFavorites: () =>
                set({
                    favoriteIds: [],
                }),
        }),
        {
            name: 'zolotoydar-favorites',
            version: 1,

            partialize: (state) => ({
                favoriteIds: state.favoriteIds,
            }),
        },
    ),
)
