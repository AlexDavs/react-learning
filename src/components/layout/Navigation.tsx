import { NavLink } from 'react-router'
import { navigationItems } from '@/config/navigation'

export function Navigation() {
    return (
        <nav
            aria-label="Основное меню"
            className="hidden items-center justify-center gap-5 xl:flex 2xl:gap-7"
        >
            {navigationItems.map((item) => (
                <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                        `group relative py-3 text-base font-medium whitespace-nowrap transition-colors duration-300 2xl:text-lg ${
                            isActive ? 'text-gold-dark' : 'text-foreground hover:text-gold-dark'
                        }`
                    }
                >
                    {({ isActive }) => (
                        <>
                            {item.label}

                            <span
                                aria-hidden="true"
                                className={`bg-gold absolute inset-x-0 bottom-1 h-px origin-center transition-transform duration-300 ${
                                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                                }`}
                            />
                        </>
                    )}
                </NavLink>
            ))}
        </nav>
    )
}
