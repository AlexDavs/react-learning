import { Link } from 'react-router'

import { Icon } from '@/components/ui/Icon'
import { formatPrice } from '@/utils/formatPrice'

import type { CartSummary as CartSummaryData } from '@/types/cart'

interface CartSummaryProps {
    summary: CartSummaryData
    hasUnavailableItems: boolean
}

export function CartSummary({ summary, hasUnavailableItems }: CartSummaryProps) {
    const canCheckout = summary.totalQuantity > 0 && !hasUnavailableItems

    return (
        <aside className="border-border rounded-xl border bg-white p-5 md:p-7">
            <h2 className="text-foreground text-xl font-semibold">Ваш заказ</h2>

            <div className="border-border/60 mt-6 space-y-4 border-b pb-6">
                <div className="flex items-center justify-between gap-4 text-sm">
                    <span className="text-secondary">Позиций в заказе</span>

                    <span className="font-medium">{summary.itemsCount}</span>
                </div>

                <div className="flex items-center justify-between gap-4 text-sm">
                    <span className="text-secondary">Количество изделий</span>

                    <span className="font-medium">{summary.totalQuantity}</span>
                </div>

                <div className="flex items-center justify-between gap-4 text-sm">
                    <span className="text-secondary">Стоимость изделий</span>

                    <span className="font-medium whitespace-nowrap">
                        {formatPrice(summary.subtotal)}
                    </span>
                </div>

                <div className="flex items-start justify-between gap-4 text-sm">
                    <span className="text-secondary">Доставка</span>

                    <span className="text-secondary text-right">При оформлении</span>
                </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <span className="text-lg font-semibold">Итого</span>

                <span
                    aria-live="polite"
                    className="text-gold-dark text-2xl font-semibold whitespace-nowrap"
                >
                    {formatPrice(summary.total)}
                </span>
            </div>

            {canCheckout ? (
                <Link
                    to="/checkout"
                    className="bg-gold-dark hover:bg-dark-light mt-6 flex min-h-13 w-full items-center justify-center gap-3 rounded-full px-5 py-3 text-sm font-medium text-white transition-colors"
                >
                    Оформить заказ
                    <Icon name="arrow" size={18} />
                </Link>
            ) : (
                <button
                    type="button"
                    disabled
                    className="bg-gold-dark mt-6 min-h-13 w-full cursor-not-allowed rounded-full px-5 py-3 text-sm font-medium text-white opacity-40"
                >
                    Оформить заказ
                </button>
            )}

            <p className="text-secondary mt-4 text-center text-xs leading-relaxed">
                Стоимость и сроки изготовления будут подтверждены при оформлении заказа.
            </p>

            <div className="border-border/60 mt-6 space-y-4 border-t pt-6">
                <div className="flex items-center gap-3">
                    <Icon name="gem" size={22} />

                    <span className="text-secondary text-sm">Индивидуальное изготовление</span>
                </div>

                <div className="flex items-center gap-3">
                    <Icon name="shield" size={22} />

                    <span className="text-secondary text-sm">Гарантия качества</span>
                </div>

                <div className="flex items-center gap-3">
                    <Icon name="gift" size={22} />

                    <span className="text-secondary text-sm">Фирменная упаковка</span>
                </div>
            </div>
        </aside>
    )
}
