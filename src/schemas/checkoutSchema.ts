import { z } from 'zod'

const phoneSchema = z
    .string()
    .trim()
    .min(1, 'Введите номер телефона')
    .max(30, 'Слишком длинный номер телефона')
    .refine((value) => {
        const normalized = value.replace(/[\s()-]/g, '')

        return /^\+?\d{10,15}$/.test(normalized)
    }, 'Введите корректный номер телефона')

export const checkoutContactsSchema = z.object({
    firstName: z.string().trim().min(2, 'Введите имя').max(100, 'Максимум 100 символов'),

    lastName: z.string().trim().max(100, 'Максимум 100 символов'),

    phone: phoneSchema,

    email: z
        .string()
        .trim()
        .min(1, 'Введите электронную почту')
        .max(254, 'Слишком длинный адрес')
        .email('Введите корректную электронную почту'),
})

export const checkoutAddressSchema = z.object({
    city: z.string().trim().max(200, 'Максимум 200 символов'),

    street: z.string().trim().max(200, 'Максимум 200 символов'),

    house: z.string().trim().max(50, 'Максимум 50 символов'),

    apartment: z.string().trim().max(50, 'Максимум 50 символов'),

    postalCode: z.string().trim().max(20, 'Слишком длинный почтовый индекс'),
})

export const checkoutSchema = z
    .object({
        contacts: checkoutContactsSchema,

        deliveryMethod: z.enum(['pickup', 'courier']),

        address: checkoutAddressSchema,

        comment: z.string().trim().max(1000, 'Максимум 1000 символов'),

        acceptedPrivacyPolicy: z
            .boolean()
            .refine((value) => value, 'Необходимо подтвердить согласие'),
    })
    .superRefine((data, context) => {
        if (data.deliveryMethod !== 'courier') {
            return
        }

        if (!data.address.city) {
            context.addIssue({
                code: 'custom',
                path: ['address', 'city'],
                message: 'Укажите город',
            })
        }

        if (!data.address.street) {
            context.addIssue({
                code: 'custom',
                path: ['address', 'street'],
                message: 'Укажите улицу',
            })
        }

        if (!data.address.house) {
            context.addIssue({
                code: 'custom',
                path: ['address', 'house'],
                message: 'Укажите номер дома',
            })
        }
    })
