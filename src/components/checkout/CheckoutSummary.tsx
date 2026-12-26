import { Link } from 'react-router'
import { useFormContext } from 'react-hook-form'

import { Icon } from '@/components/ui/Icon'
import { OptimizedImage } from '@/components/ui/OptimizedImage'
import { FormError } from '@/components/forms/FormError'

import { metals } from '@/config/metals'
import { goldColors } from '@/config/goldColors'
import { formatPrice } from '@/utils/formatPrice'

import type { CheckoutFormData } from '@/types/checkout'
import type { CartItemDetails, CartSummary } from '@/types/cart'

interface CheckoutSummaryProps {
    items: CartItemDetails[]
    summary: CartSummary
    disabled?: boolean
}

export function CheckoutSummary({ items, summary, disabled = false }: CheckoutSummaryProps) {
    const {
        register,
        formState: { errors, isSubmitting },
    } = useFormContext<CheckoutFormData>()

    return (
        <aside className="checkout-section">
            <div className="mb-6 flex items-center justify-between gap-3">
                <h2 className="font-display text-xl font-semibold">Ваш заказ</h2>

                <Link to="/cart" className="text-gold-dark text-xs hover:underline">
                    Изменить
                </Link>
            </div>

            <div className="scrollbar-gold max-h-100 overflow-y-auto">
                {items.map((item) => (
                    <div key={item.id} className="border-border/60 flex gap-3 border-b py-4">
                        <div className="border-border/60 size-20 shrink-0 overflow-hidden rounded-md border">
                            <OptimizedImage
                                src={item.variant.image}
                                alt={item.product.name}
                                className="size-full object-contain p-1"
                            />
                        </div>

                        <div className="min-w-0 flex-1">
                            <Link
                                to={`/product/${item.product.slug}`}
                                className="hover:text-gold-dark text-sm font-medium"
                            >
                                {item.product.name}
                            </Link>

                            <p className="text-secondary mt-1 text-xs">
                                {metals[item.variant.metal].label} {item.variant.purity}
                            </p>

                            {item.variant.metal === 'gold' && (
                                <p className="text-secondary mt-1 text-xs">
                                    {goldColors[item.variant.color].label}
                                </p>
                            )}

                            {item.size !== null && (
                                <p className="text-secondary mt-1 text-xs">Размер: {item.size}</p>
                            )}

                            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                                <span className="text-secondary text-xs">{item.quantity} шт.</span>

                                <span className="text-gold-dark text-sm font-semibold">
                                    {formatPrice(item.totalPrice)}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between gap-3">
                    <span className="text-secondary">Количество изделий</span>

                    <span>{summary.totalQuantity}</span>
                </div>

                <div className="flex justify-between gap-3">
                    <span className="text-secondary">Стоимость изделий</span>

                    <span>{formatPrice(summary.subtotal)}</span>
                </div>

                <div className="flex justify-between gap-3">
                    <span className="text-secondary">Доставка</span>

                    <span>По согласованию</span>
                </div>
            </div>

            <div className="border-border/60 mt-5 border-t pt-5">
                <p className="text-secondary mb-2 text-sm">Предварительная стоимость</p>

                <p className="text-gold-dark text-2xl font-semibold">
                    {formatPrice(summary.total)}
                </p>
            </div>

            {/* Согласие на обработку персональных данных */}
            <div className="mt-6">
                <label className="flex cursor-pointer items-start gap-3">
                    <input
                        {...register('acceptedPrivacyPolicy')}
                        type="checkbox"
                        aria-required="true"
                        aria-invalid={Boolean(errors.acceptedPrivacyPolicy)}
                        aria-describedby={
                            errors.acceptedPrivacyPolicy ? 'checkout-consent-error' : undefined
                        }
                        className="accent-gold-dark mt-0.5 size-4 shrink-0"
                    />

                    <span className="text-secondary text-xs leading-relaxed">
                        Подтверждаю согласие на обработку контактных данных для оформления заказа.
                    </span>
                </label>

                <FormError
                    id="checkout-consent-error"
                    message={errors.acceptedPrivacyPolicy?.message}
                />
            </div>

            {/* Кнопка оформления заказа */}
            <button
                type="submit"
                disabled={disabled || isSubmitting}
                aria-busy={isSubmitting}
                className="bg-gold-dark hover:bg-dark mt-6 flex min-h-13 w-full cursor-pointer items-center justify-center gap-3 rounded-full px-5 text-sm font-medium text-white transition-colors disabled:cursor-not-allowed disabled:opacity-40"
            >
                {isSubmitting ? (
                    <>
                        <span
                            aria-hidden="true"
                            className="size-5 animate-spin rounded-full border-2 border-white/30 border-t-white motion-reduce:animate-none"
                        />
                        Оформление заказа...
                    </>
                ) : (
                    <>
                        Оформить заказ
                        <Icon name="arrow" size={20} />
                    </>
                )}
            </button>

            <div className="bg-muted mt-5 flex items-start gap-3 rounded-lg p-4">
                <div className="text-gold-dark shrink-0">
                    <Icon name="gem" size={24} />
                </div>

                <p className="text-secondary text-xs leading-relaxed">
                    Все украшения изготавливаются индивидуально. Окончательная стоимость и сроки
                    изготовления согласовываются отдельно.
                </p>
            </div>
        </aside>
    )
}
