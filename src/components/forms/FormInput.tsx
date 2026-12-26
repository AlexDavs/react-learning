import { useId } from 'react'

import { FormError } from '@/components/forms/FormError'

import type { ComponentPropsWithRef } from 'react'

interface FormInputProps extends ComponentPropsWithRef<'input'> {
    label: string
    error?: string
    isRequired?: boolean
}

export function FormInput({
    label,
    error,
    isRequired = false,
    id,
    className = '',
    ...props
}: FormInputProps) {
    const generatedId = useId()

    const inputId = id ?? generatedId
    const errorId = `${inputId}-error`

    return (
        <div className="min-w-0">
            <label htmlFor={inputId} className="checkout-label">
                {label}

                {isRequired && <span className="text-gold-dark ml-1">*</span>}
            </label>

            <input
                {...props}
                id={inputId}
                aria-required={isRequired || undefined}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? errorId : undefined}
                className={`checkout-input ${
                    error ? 'border-danger focus:border-danger focus:ring-danger/10' : ''
                } ${className}`}
            />

            <FormError id={errorId} message={error} />
        </div>
    )
}
