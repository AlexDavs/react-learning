interface FormErrorProps {
    id?: string
    message?: string
}

export function FormError({ id, message }: FormErrorProps) {
    if (!message) {
        return null
    }

    return (
        <p id={id} role="alert" className="text-danger mt-2 text-xs leading-relaxed">
            {message}
        </p>
    )
}
