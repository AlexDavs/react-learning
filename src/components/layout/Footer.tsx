import { Link } from 'react-router'
import { Logo } from '@/components/brand/Logo'
import { Icon } from '@/components/ui/Icon'
import { footerNavigation } from '@/config/footerNavigation'

export function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="brand-background text-white">
            <div className="page-container">
                {/* Main footer */}
                <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:grid-cols-3 xl:grid-cols-[1.4fr_1fr_1fr_1fr] xl:gap-10">
                    {/* Brand */}
                    <div className="col-span-2 md:col-span-3 xl:col-span-1">
                        <Logo variant="dark" />

                        <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/70">
                            Украшения, которые становятся частью вашей истории. Красота, вдохновение
                            и гармония навсегда.
                        </p>

                        <Link
                            to="/contacts"
                            className="text-gold-light mt-5 inline-flex items-center gap-3 text-sm transition-colors hover:text-white"
                        >
                            <Icon name="mail" size={20} />
                            Связаться с нами
                        </Link>
                    </div>

                    {/* Navigation groups */}
                    {footerNavigation.map((group) => (
                        <nav key={group.title} aria-label={group.title}>
                            <h3 className="font-display text-gold-light mb-5 text-xl">
                                {group.title}
                            </h3>

                            <ul className="flex flex-col gap-3">
                                {group.links.map((link) => (
                                    <li key={link.path}>
                                        <Link
                                            to={link.path}
                                            className="hover:text-gold-light text-sm leading-relaxed text-white/75 transition-colors duration-300"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}
                </div>

                {/* Bottom footer */}
                <div className="flex flex-col gap-4 border-t border-white/15 py-6 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
                    <p>© {currentYear} Золотой Дар. Все права защищены.</p>

                    <div className="flex flex-wrap gap-x-6 gap-y-3">
                        <Link to="/privacy" className="hover:text-gold-light transition-colors">
                            Политика конфиденциальности
                        </Link>

                        <Link to="/terms" className="hover:text-gold-light transition-colors">
                            Условия использования
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
