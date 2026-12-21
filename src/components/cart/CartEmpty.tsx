import { Link } from 'react-router'

import { Icon } from '@/components/ui/Icon'

export function CartEmpty() {
    return (
        <div className="flex flex-col items-center px-4 py-16 text-center md:py-24">
            <div className="bg-muted text-gold-dark flex size-28 items-center justify-center rounded-full">
                <Icon name="bag" size={48} />
            </div>

            <h2 className="text-foreground mt-7 text-2xl font-semibold md:text-3xl">
                Ваша корзина пока пуста
            </h2>

            <p className="text-secondary mt-4 max-w-md text-sm leading-relaxed md:text-base">
                Откройте для себя наши коллекции и выберите украшения, которые подчеркнут вашу
                индивидуальность.
            </p>

            <Link
                to="/catalog"
                className="bg-gold-dark hover:bg-dark-light mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-8 py-3 text-sm font-medium text-white transition-colors"
            >
                Перейти в каталог
                <Icon name="arrow" size={18} />
            </Link>

            <Link
                to="/favorites"
                className="text-gold-dark mt-5 text-sm underline-offset-4 hover:underline"
            >
                Посмотреть избранное
            </Link>
        </div>
    )
}
