import { Link } from 'react-router'
import { FormProvider } from 'react-hook-form'

import { Seo } from '@/components/seo/Seo'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Icon } from '@/components/ui/Icon'

import { CheckoutContacts } from '@/components/checkout/CheckoutContacts'
import { CheckoutDelivery } from '@/components/checkout/CheckoutDelivery'
import { CheckoutComment } from '@/components/checkout/CheckoutComment'
import { CheckoutSummary } from '@/components/checkout/CheckoutSummary'

import { useCheckout } from '@/hooks/useCheckout'

export function CheckoutPage() {
    const {
        items,
        summary,
        unavailableItems,
        form,
        canCheckout,
        isPrepared,
        resetPrepared,
        onSubmit,
    } = useCheckout()

    const hasUnavailableItems = unavailableItems.length > 0

    return (
        <section className="page-container py-6 md:py-10">
            <Seo
                title="Оформление заказа"
                description="Оформление заказа на индивидуальное изготовление ювелирных украшений."
                noIndex
            />

            <Breadcrumbs
                items={[
                    {
                        label: 'Корзина',
                        path: '/cart',
                    },
                    {
                        label: 'Оформление заказа',
                    },
                ]}
            />

            <h1 className="font-display mt-6 text-3xl font-semibold md:text-4xl">
                Оформление заказа
            </h1>

            {!canCheckout ? (
                <div className="flex min-h-[45vh] flex-col items-center justify-center gap-5 text-center">
                    <div className="bg-muted text-gold-dark flex size-20 items-center justify-center rounded-full">
                        <Icon name="bag" size={36} />
                    </div>

                    <h2 className="text-xl font-medium">
                        {hasUnavailableItems ? 'Необходимо обновить корзину' : 'Ваша корзина пуста'}
                    </h2>

                    <p className="text-secondary max-w-md text-sm">
                        {hasUnavailableItems
                            ? 'Некоторые позиции недоступны. Проверьте состав заказа перед оформлением.'
                            : 'Добавьте украшения в корзину, чтобы оформить заказ.'}
                    </p>

                    <Link
                        to={hasUnavailableItems ? '/cart' : '/catalog'}
                        className="bg-gold-dark hover:bg-dark rounded-full px-8 py-3 text-sm text-white transition-colors"
                    >
                        {hasUnavailableItems ? 'Перейти в корзину' : 'Перейти в каталог'}
                    </Link>
                </div>
            ) : (
                <FormProvider {...form}>
                    <form
                        noValidate
                        onChange={resetPrepared}
                        onSubmit={(event) => {
                            resetPrepared()
                            void onSubmit(event)
                        }}
                        className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[minmax(0,1fr)_420px] xl:gap-12"
                    >
                        <div className="min-w-0 space-y-6">
                            <CheckoutContacts />

                            <CheckoutDelivery />

                            <CheckoutComment />

                            <Link
                                to="/cart"
                                className="text-gold-dark inline-flex items-center gap-2 text-sm hover:underline"
                            >
                                <span className="rotate-180">
                                    <Icon name="arrow" size={18} />
                                </span>
                                Вернуться в корзину
                            </Link>
                        </div>

                        <div className="min-w-0 lg:sticky lg:top-6">
                            <CheckoutSummary
                                items={items}
                                summary={summary}
                                disabled={!canCheckout}
                            />

                            {isPrepared && (
                                <div
                                    role="status"
                                    className="bg-muted border-border mt-5 rounded-xl border p-5"
                                >
                                    <p className="text-gold-dark font-medium">
                                        Данные заказа подготовлены
                                    </p>

                                    <p className="text-secondary mt-2 text-sm">
                                        Это демонстрационный режим. Заказ не отправлен на сервер.
                                    </p>
                                </div>
                            )}
                        </div>
                    </form>
                </FormProvider>
            )}
        </section>
    )
}
