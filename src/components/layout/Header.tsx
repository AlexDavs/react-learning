import { useState } from 'react'
import { Link } from 'react-router'
import { Logo } from '@/components/brand/Logo'
import { Navigation } from '@/components/layout/Navigation'
import { HeaderActions } from '@/components/layout/HeaderActions'
import { MobileMenu } from '@/components/layout/MobileMenu'
import { Icon } from '@/components/ui/Icon'

export function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    return (
        <header className="border-border/60 text-foreground relative z-50 border-b bg-white">
            <div className="page-container grid min-h-20 grid-cols-[auto_1fr] items-center gap-4 py-1 xl:grid-cols-[1fr_auto_1fr]">
                {/* Logo */}
                <div className="justify-self-start">
                    <Logo />
                </div>

                {/* Desktop navigation */}
                <Navigation />

                {/* Header actions */}
                <div className="flex items-center gap-3 justify-self-end 2xl:gap-5">
                    <HeaderActions />

                    <Link
                        to="/catalog"
                        className="border-gold text-gold-dark hover:bg-gold-dark hidden items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-medium whitespace-nowrap transition-colors duration-300 hover:text-white min-[1700px]:inline-flex"
                    >
                        Подобрать украшение
                        <Icon name="arrow" size={18} />
                    </Link>

                    <button
                        type="button"
                        aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
                        aria-expanded={isMenuOpen}
                        aria-controls={isMenuOpen ? 'mobile-menu' : undefined}
                        onClick={() => setIsMenuOpen((previous) => !previous)}
                        className="text-foreground hover:text-gold flex size-10 items-center justify-center xl:hidden"
                    >
                        <Icon name={isMenuOpen ? 'close' : 'menu'} size={26} />
                    </button>
                </div>
            </div>

            <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
        </header>
    )
}
