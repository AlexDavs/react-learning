import type { CheckoutFormData, DeliveryMethod } from '@/types/checkout'

interface DeliveryOption {
    value: DeliveryMethod
    label: string
    description: string
}

export const deliveryOptions: DeliveryOption[] = [
    {
        value: 'pickup',
        label: 'Самовывоз',
        description: 'Место и время получения согласовываются после оформления заказа.',
    },
    {
        value: 'courier',
        label: 'Курьерская доставка',
        description: 'Стоимость и сроки доставки согласовываются индивидуально.',
    },
]

export const checkoutInitialValues: CheckoutFormData = {
    contacts: {
        firstName: '',
        lastName: '',
        phone: '',
        email: '',
    },

    deliveryMethod: 'pickup',

    address: {
        city: '',
        street: '',
        house: '',
        apartment: '',
        postalCode: '',
    },

    comment: '',
    acceptedPrivacyPolicy: false,
}
