import { Link } from 'react-router'
import * as Dialog from '@radix-ui/react-dialog'

import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Icon } from '@/components/ui/Icon'

import { CartItem } from '@/components/cart/CartItem'
import { CartSummary } from '@/components/cart/CartSummary'
import { CartEmpty } from '@/components/cart/CartEmpty'

import { useCart } from '@/hooks/useCart'

export function CartPage() {
    const {
        items,
        unavailableItems,
        summary,
        isEmpty,
        removeItem,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
    } = useCart()

    const hasUnavailableItems = unavailableItems.length > 0

    return (
        <section className="page-container py-6 md:py-10">
            <Breadcrumbs
                items={[
                    {
                        label: 'Корзина',
                    },
                ]}
            />

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-baseline gap-3">
                    <h1 className="text-foreground text-3xl font-semibold md:text-4xl">Корзина</h1>

                    {!isEmpty && (
                        <span className="text-secondary text-sm">
                            ({summary.itemsCount + unavailableItems.length})
                        </span>
                    )}
                </div>

                {!isEmpty && (
                    <Dialog.Root>
                        <Dialog.Trigger asChild>
                            <button
                                type="button"
                                className="text-secondary hover:text-danger flex cursor-pointer items-center gap-2 text-sm transition-colors"
                            >
                                <Icon name="close" size={16} />
                                Очистить корзину
                            </button>
                        </Dialog.Trigger>

                        <Dialog.Portal>
                            <Dialog.Overlay className="animate-drawer-overlay fixed inset-0 z-100 bg-black/50" />

                            <Dialog.Content className="fixed top-1/2 left-1/2 z-101 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl bg-white p-6 shadow-xl outline-none md:p-8">
                                <Dialog.Title className="text-foreground text-xl font-semibold">
                                    Очистить корзину?
                                </Dialog.Title>

                                <Dialog.Description className="text-secondary mt-3 text-sm leading-relaxed">
                                    Все добавленные изделия будут удалены из корзины.
                                </Dialog.Description>

                                <div className="mt-7 flex flex-wrap justify-end gap-3">
                                    <Dialog.Close asChild>
                                        <button
                                            type="button"
                                            className="border-border text-foreground hover:bg-muted cursor-pointer rounded-full border px-6 py-3 text-sm transition-colors"
                                        >
                                            Отмена
                                        </button>
                                    </Dialog.Close>

                                    <Dialog.Close asChild>
                                        <button
                                            type="button"
                                            onClick={clearCart}
                                            className="bg-gold-dark hover:bg-dark-light cursor-pointer rounded-full px-6 py-3 text-sm font-medium text-white transition-colors"
                                        >
                                            Очистить
                                        </button>
                                    </Dialog.Close>
                                </div>
                            </Dialog.Content>
                        </Dialog.Portal>
                    </Dialog.Root>
                )}
            </div>

            {isEmpty ? (
                <CartEmpty />
            ) : (
                <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_400px] xl:gap-12">
                    <div className="min-w-0">
                        {hasUnavailableItems && (
                            <div
                                role="alert"
                                className="border-danger/30 bg-muted mb-6 rounded-lg border p-5"
                            >
                                <h2 className="text-danger font-semibold">
                                    Некоторые изделия недоступны
                                </h2>

                                <p className="text-secondary mt-2 text-sm leading-relaxed">
                                    Эти варианты больше не найдены в каталоге. Удалите их, чтобы
                                    продолжить оформление заказа.
                                </p>

                                <div className="mt-4 space-y-3">
                                    {unavailableItems.map((item) => (
                                        <div
                                            key={item.id}
                                            className="border-border/60 flex flex-wrap items-center justify-between gap-3 border-t pt-3"
                                        >
                                            <span className="text-secondary text-sm">
                                                Изделие №{item.productId}, вариант №{item.variantId}
                                            </span>

                                            <button
                                                type="button"
                                                onClick={() => removeItem(item.id)}
                                                className="text-danger cursor-pointer text-sm hover:underline"
                                            >
                                                Удалить
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="border-border/60 border-t">
                            {items.map((item) => (
                                <CartItem
                                    key={item.id}
                                    item={item}
                                    onIncrease={() => increaseQuantity(item.id)}
                                    onDecrease={() => decreaseQuantity(item.id)}
                                    onRemove={() => removeItem(item.id)}
                                />
                            ))}
                        </div>

                        <Link
                            to="/catalog"
                            className="text-gold-dark mt-7 inline-flex items-center gap-3 text-sm font-medium hover:underline"
                        >
                            <span className="rotate-180">
                                <Icon name="arrow" size={18} />
                            </span>
                            Продолжить покупки
                        </Link>
                    </div>

                    <div className="min-w-0 lg:sticky lg:top-6">
                        <CartSummary summary={summary} hasUnavailableItems={hasUnavailableItems} />
                    </div>
                </div>
            )}
        </section>
    )
}
