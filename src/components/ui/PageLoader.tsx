export function PageLoader() {
    return (
        <div
            role="status"
            aria-live="polite"
            className="flex min-h-[65vh] flex-col items-center justify-center gap-5"
        >
            <div
                aria-hidden="true"
                className="border-gold-light border-t-gold-dark size-12 animate-spin rounded-full border-2 motion-reduce:animate-none"
            />

            <span className="text-secondary text-sm tracking-wide">Загрузка страницы...</span>
        </div>
    )
}
