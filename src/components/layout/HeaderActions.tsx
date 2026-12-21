import { Link } from 'react-router'

import { Icon } from '@/components/ui/Icon'
import { FavoritesButton } from '@/components/ui/FavoritesButton'
import { CartButton } from '@/components/ui/CartButton'

import type { IconName } from '@/components/ui/Icon'

interface HeaderAction {
    path: string
    label: string
    icon: IconName
}

const actions: HeaderAction[] = [
    {
        path: '/search',
        label: 'Поиск',
        icon: 'search',
    },
    {
        path: '/favorites',
        label: 'Избранное',
        icon: 'heart',
    },
    {
        path: '/login',
        label: 'Личный кабинет',
        icon: 'user',
    },
    {
        path: '/cart',
        label: 'Корзина',
        icon: 'bag',
    },
]

export function HeaderActions() {
    return (
        <div className="flex shrink-0 items-center gap-1 sm:gap-2 2xl:gap-3">
            {actions.map((action) => {
                if (action.icon === 'heart') {
                    return <FavoritesButton key={action.path} />
                }

                if (action.icon === 'bag') {
                    return <CartButton key={action.path} />
                }

                return (
                    <Link
                        key={action.path}
                        to={action.path}
                        aria-label={action.label}
                        title={action.label}
                        className={`text-foreground hover:bg-muted hover:text-gold size-9 items-center justify-center rounded-full transition-colors duration-300 sm:size-10 ${
                            action.icon === 'search' ? 'hidden sm:flex' : 'flex'
                        }`}
                    >
                        <Icon name={action.icon} size={24} />
                    </Link>
                )
            })}
        </div>
    )
}
