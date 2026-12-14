import { NavLink } from 'react-router'
import { navigationItems } from '@/config/navigation'

interface MobileMenuProps {
    isOpen: boolean
    onClose: () => void
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
    if (!isOpen) {
        return null
    }

    return (
        <nav
            id="mobile-menu"
            aria-label="Мобильное меню"
            className="border-border absolute inset-x-0 top-full z-50 flex flex-col gap-1 border-t bg-white px-6 py-5 shadow-lg xl:hidden"
        >
            {navigationItems.map((item) => (
                <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={onClose}
                    className={({ isActive }) =>
                        `border-border/40 hover:text-gold border-b py-3 text-base font-medium transition-colors ${
                            isActive ? 'text-gold-dark' : 'text-foreground'
                        }`
                    }
                >
                    {item.label}
                </NavLink>
            ))}

            <NavLink to="/search" onClick={onClose} className="py-3 text-base sm:hidden">
                Поиск
            </NavLink>

            <NavLink to="/favorites" onClick={onClose} className="py-3 text-base sm:hidden">
                Избранное
            </NavLink>

            <NavLink
                to="/catalog"
                onClick={onClose}
                className="border-gold text-gold-dark hover:bg-muted mt-4 rounded-full border px-5 py-3 text-center text-base"
            >
                Подобрать украшение
            </NavLink>
        </nav>
    )
}
