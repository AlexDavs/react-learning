import { Link } from 'react-router'

import { Seo } from '@/components/seo/Seo'
import { Icon } from '@/components/ui/Icon'

export function NotFoundPage() {
    return (
        <section className="page-container flex min-h-[65vh] items-center justify-center py-16 md:py-24">
            <Seo
                title="Страница не найдена"
                description="Запрашиваемая страница не существует или была перемещена."
                noIndex
            />

            <div className="flex max-w-xl flex-col items-center text-center">
                <div className="bg-muted text-gold-dark mb-6 flex size-20 items-center justify-center rounded-full">
                    <Icon name="gem" size={36} />
                </div>

                <span
                    aria-hidden="true"
                    className="text-gold-dark text-8xl leading-none font-light tracking-tight md:text-[140px]"
                >
                    404
                </span>

                <div className="bg-gold-light my-6 h-px w-20" />

                <h1 className="text-3xl font-medium md:text-4xl">Страница не найдена</h1>

                <p className="text-secondary mt-4 max-w-md text-sm leading-relaxed md:text-base">
                    Возможно, страница была перемещена, удалена или адрес указан неверно. Продолжите
                    знакомство с нашими ювелирными украшениями.
                </p>

                <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
                    <Link
                        to="/"
                        className="bg-gold-dark hover:bg-dark-light inline-flex min-h-12 items-center justify-center rounded-full px-8 text-sm font-medium text-white transition-colors"
                    >
                        На главную
                    </Link>

                    <Link
                        to="/catalog"
                        className="border-gold-dark text-gold-dark hover:bg-muted inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-8 text-sm font-medium transition-colors"
                    >
                        Перейти в каталог
                        <Icon name="arrow" size={18} />
                    </Link>
                </div>
            </div>
        </section>
    )
}
