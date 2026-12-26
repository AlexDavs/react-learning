import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { useCart } from '@/hooks/useCart'

import { checkoutInitialValues } from '@/config/checkout'
import { checkoutSchema } from '@/schemas/checkoutSchema'

import type { CheckoutFormData, CheckoutPayload } from '@/types/checkout'

export function useCheckout() {
    const cart = useCart()

    const [isPrepared, setIsPrepared] = useState(false)

    const form = useForm<CheckoutFormData>({
        resolver: zodResolver(checkoutSchema),

        defaultValues: checkoutInitialValues,

        mode: 'onTouched',

        reValidateMode: 'onChange',

        shouldFocusError: true,

        shouldUnregister: false,
    })

    const canCheckout = cart.items.length > 0 && cart.unavailableItems.length === 0

    function submitOrder(data: CheckoutFormData) {
        setIsPrepared(false)

        if (!canCheckout) {
            return
        }

        const payload: CheckoutPayload = {
            contacts: data.contacts,

            deliveryMethod: data.deliveryMethod,

            address: data.deliveryMethod === 'courier' ? data.address : null,

            comment: data.comment,

            acceptedPrivacyPolicy: data.acceptedPrivacyPolicy,

            items: cart.items.map((item) => ({
                productId: item.productId,
                variantId: item.variantId,
                size: item.size,
                quantity: item.quantity,
            })),
        }

        // Демонстрационный режим.
        // Позже здесь будет запрос к Laravel REST API.

        setIsPrepared(payload.items.length > 0)
    }

    function resetPrepared() {
        setIsPrepared(false)
    }

    return {
        ...cart,

        form,

        canCheckout,

        isPrepared,

        resetPrepared,

        onSubmit: form.handleSubmit(submitOrder),
    }
}
