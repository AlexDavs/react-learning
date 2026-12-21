import { Link } from 'react-router'

import { Icon } from '@/components/ui/Icon'

import { useFavoritesStore } from '@/stores/useFavoritesStore'

export function FavoritesButton() {
    const count = useFavoritesStore((state) => state.favoriteIds.length)

    return (
        <Link
            to="/favorites"
            aria-label={`Избранное: ${count}`}
            title="Избранное"
            className="text-foreground hover:bg-muted hover:text-gold relative hidden size-9 shrink-0 items-center justify-center rounded-full transition-colors duration-300 sm:flex sm:size-10"
        >
            <Icon name="heart" size={24} />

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
