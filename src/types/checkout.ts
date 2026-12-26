import type { z } from 'zod'

import type {
    checkoutSchema,
    checkoutContactsSchema,
    checkoutAddressSchema,
} from '@/schemas/checkoutSchema'

export type CheckoutFormData = z.infer<typeof checkoutSchema>

export type CheckoutContacts = z.infer<typeof checkoutContactsSchema>

export type CheckoutAddress = z.infer<typeof checkoutAddressSchema>

export type DeliveryMethod = CheckoutFormData['deliveryMethod']

export interface CheckoutOrderItem {
    productId: number
    variantId: number
    size: number | null
    quantity: number
}

export interface CheckoutPayload {
    contacts: CheckoutContacts
    deliveryMethod: DeliveryMethod
    address: CheckoutAddress | null
    comment: string
    acceptedPrivacyPolicy: boolean
    items: CheckoutOrderItem[]
}
