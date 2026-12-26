import { useFormContext, useWatch } from 'react-hook-form'

import { FormTextarea } from '@/components/forms/FormTextarea'

import type { CheckoutFormData } from '@/types/checkout'

const MAX_COMMENT_LENGTH = 1000

export function CheckoutComment() {
    const {
        register,
        control,
        formState: { errors },
    } = useFormContext<CheckoutFormData>()

    const comment = useWatch({
        control,
        name: 'comment',
    })

    return (
        <section className="checkout-section">
            <h2 className="font-display mb-5 text-xl font-semibold">Дополнительные пожелания</h2>

            <FormTextarea
                {...register('comment')}
                label="Комментарий к заказу"
                placeholder="Особенности изготовления, гравировка, упаковка и другие пожелания..."
                maxLength={MAX_COMMENT_LENGTH}
                rows={5}
                error={errors.comment?.message}
            />

            <p className="text-secondary mt-2 text-right text-xs">
                {comment.length} / {MAX_COMMENT_LENGTH}
            </p>
        </section>
    )
}
