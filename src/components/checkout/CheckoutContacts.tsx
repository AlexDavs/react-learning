import { useFormContext } from 'react-hook-form'

import { FormInput } from '@/components/forms/FormInput'

import type { CheckoutFormData } from '@/types/checkout'

export function CheckoutContacts() {
    const {
        register,
        formState: { errors },
    } = useFormContext<CheckoutFormData>()

    return (
        <section className="checkout-section">
            <h2 className="font-display mb-6 text-xl font-semibold">Контактные данные</h2>

            <div className="grid gap-5 sm:grid-cols-2">
                <FormInput
                    {...register('contacts.firstName')}
                    label="Имя"
                    placeholder="Ваше имя"
                    autoComplete="given-name"
                    maxLength={100}
                    isRequired
                    error={errors.contacts?.firstName?.message}
                />

                <FormInput
                    {...register('contacts.lastName')}
                    label="Фамилия"
                    placeholder="Ваша фамилия"
                    autoComplete="family-name"
                    maxLength={100}
                    error={errors.contacts?.lastName?.message}
                />

                <FormInput
                    {...register('contacts.phone')}
                    label="Телефон"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+7 (___) ___-__-__"
                    maxLength={30}
                    isRequired
                    error={errors.contacts?.phone?.message}
                />

                <FormInput
                    {...register('contacts.email')}
                    label="Электронная почта"
                    type="email"
                    autoComplete="email"
                    placeholder="example@mail.ru"
                    maxLength={254}
                    isRequired
                    error={errors.contacts?.email?.message}
                />
            </div>

            <p className="text-secondary mt-5 text-xs leading-relaxed">
                Контактные данные необходимы для согласования стоимости, комплектации и сроков
                изготовления украшений.
            </p>
        </section>
    )
}
