import { Link } from 'react-router'

import { Icon } from '@/components/ui/Icon'

interface AddToCartNoticeProps {
    onClose: () => void
}

export function AddToCartNotice({ onClose }: AddToCartNoticeProps) {
    return (
        <div className="border-border bg-muted mt-4 rounded-lg border p-5">
            <div className="flex items-start gap-3">
                <div className="bg-gold-dark flex size-10 shrink-0 items-center justify-center rounded-full text-white">
                    <Icon name="bag" size={22} />
                </div>

                <div className="min-w-0 flex-1">
                    <p role="status" className="text-gold-dark font-semibold">
                        Изделие добавлено в корзину
                    </p>

                    <p className="text-secondary mt-1 text-sm">
                        Вы можете оформить заказ или продолжить покупки.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Закрыть уведомление"
                    className="text-secondary hover:text-gold-dark cursor-pointer"
                >
                    <Icon name="close" size={20} />
                </button>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
                <Link
                    to="/cart"
                    className="bg-gold-dark hover:bg-dark-light inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium text-white transition-colors"
                >
                    Перейти в корзину
                </Link>

                <button
                    type="button"
                    onClick={onClose}
                    className="border-border text-gold-dark cursor-pointer rounded-full border px-6 py-3 text-sm font-medium transition-colors hover:bg-white"
                >
                    Продолжить покупки
                </button>
            </div>
        </div>
    )
}
