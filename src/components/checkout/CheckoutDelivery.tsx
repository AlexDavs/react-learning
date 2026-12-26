import { useFormContext, useWatch } from 'react-hook-form'

import { Icon } from '@/components/ui/Icon'
import { FormInput } from '@/components/forms/FormInput'

import { deliveryOptions } from '@/config/checkout'

import type { CheckoutFormData } from '@/types/checkout'

const addressFields = [
    {
        name: 'city',
        label: 'Город',
        autoComplete: 'address-level2',
        required: true,
        maxLength: 200,
    },
    {
        name: 'street',
        label: 'Улица',
        autoComplete: 'address-line1',
        required: true,
        maxLength: 200,
    },
    {
        name: 'house',
        label: 'Дом, корпус',
        autoComplete: 'off',
        required: true,
        maxLength: 50,
    },
    {
        name: 'apartment',
        label: 'Квартира, офис',
        autoComplete: 'address-line2',
        required: false,
        maxLength: 50,
    },
    {
        name: 'postalCode',
        label: 'Почтовый индекс',
        autoComplete: 'postal-code',
        required: false,
        maxLength: 20,
    },
] as const

export function CheckoutDelivery() {
    const {
        register,
        control,
        formState: { errors },
    } = useFormContext<CheckoutFormData>()

    const method = useWatch({
        control,
        name: 'deliveryMethod',
    })

    return (
        <section className="checkout-section">
            <fieldset>
                <legend className="font-display mb-6 text-xl font-semibold">
                    Способ получения
                </legend>

                <div className="grid gap-4 sm:grid-cols-2">
                    {deliveryOptions.map((option) => (
                        <label
                            key={option.value}
                            className={`flex cursor-pointer flex-col gap-3 rounded-xl border p-5 transition-colors ${
                                method === option.value
                                    ? 'border-gold-dark bg-muted'
                                    : 'border-border/60 hover:border-gold'
                            }`}
                        >
                            <div className="flex items-center justify-between">
                                <div className="text-gold-dark">
                                    <Icon
                                        name={option.value === 'pickup' ? 'location' : 'truck'}
                                        size={28}
                                    />
                                </div>

                                <input
                                    {...register('deliveryMethod')}
                                    type="radio"
                                    value={option.value}
                                    className="accent-gold-dark size-4"
                                />
                            </div>

                            <span className="font-medium">{option.label}</span>

                            <span className="text-secondary text-xs leading-relaxed">
                                {option.description}
                            </span>
                        </label>
                    ))}
                </div>
            </fieldset>

            {method === 'courier' && (
                <div className="border-border/60 mt-6 border-t pt-6">
                    <h3 className="mb-5 font-medium">Адрес доставки</h3>

                    <div className="grid gap-5 sm:grid-cols-2">
                        {addressFields.map((field) => (
                            <FormInput
                                key={field.name}
                                {...register(`address.${field.name}`)}
                                label={field.label}
                                autoComplete={field.autoComplete}
                                isRequired={field.required}
                                maxLength={field.maxLength}
                                error={errors.address?.[field.name]?.message}
                            />
                        ))}
                    </div>
                </div>
            )}
        </section>
    )
}
