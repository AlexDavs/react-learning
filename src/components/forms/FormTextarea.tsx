import { useId } from 'react'

import { FormError } from '@/components/forms/FormError'

import type { ComponentPropsWithRef } from 'react'

interface FormTextareaProps extends ComponentPropsWithRef<'textarea'> {
    label: string
    error?: string
}

export function FormTextarea({ label, error, id, className = '', ...props }: FormTextareaProps) {
    const generatedId = useId()

    const inputId = id ?? generatedId
    const errorId = `${inputId}-error`

    return (
        <div>
            <label htmlFor={inputId} className="checkout-label">
                {label}
            </label>

            <textarea
                {...props}
                id={inputId}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? errorId : undefined}
                className={`checkout-input resize-y ${
                    error ? 'border-danger focus:border-danger focus:ring-danger/10' : ''
                } ${className}`}
            />

            <FormError id={errorId} message={error} />
        </div>
    )
}
