interface CatalogPaginationProps {
    page: number
    lastPage: number
    onPageChange: (page: number) => void
}

type PaginationItem = number | 'start-ellipsis' | 'end-ellipsis'

function getPaginationItems(page: number, lastPage: number): PaginationItem[] {
    if (lastPage <= 7) {
        return Array.from({ length: lastPage }, (_, index) => index + 1)
    }

    if (page <= 4) {
        return [1, 2, 3, 4, 5, 'end-ellipsis', lastPage]
    }

    if (page >= lastPage - 3) {
        return [
            1,
            'start-ellipsis',
            lastPage - 4,
            lastPage - 3,
            lastPage - 2,
            lastPage - 1,
            lastPage,
        ]
    }

    return [1, 'start-ellipsis', page - 1, page, page + 1, 'end-ellipsis', lastPage]
}

const navigationClassName =
    'flex size-10 shrink-0 items-center justify-center rounded-md border border-border text-gold-dark transition-colors hover:border-gold hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40'

export function CatalogPagination({ page, lastPage, onPageChange }: CatalogPaginationProps) {
    if (lastPage <= 1) {
        return null
    }

    const items = getPaginationItems(page, lastPage)

    return (
        <nav
            aria-label="Пагинация каталога"
            className="flex flex-wrap items-center justify-center gap-1 sm:gap-2"
        >
            <button
                type="button"
                aria-label="Предыдущая страница"
                disabled={page === 1}
                onClick={() => onPageChange(page - 1)}
                className={navigationClassName}
            >
                <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <path d="m15 18-6-6 6-6" />
                </svg>
            </button>

            {items.map((item) => {
                if (typeof item !== 'number') {
                    return (
                        <span
                            key={item}
                            aria-hidden="true"
                            className="text-secondary flex size-8 items-center justify-center"
                        >
                            …
                        </span>
                    )
                }

                const isActive = item === page

                return (
                    <button
                        key={item}
                        type="button"
                        aria-label={`Страница ${item}`}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={() => onPageChange(item)}
                        className={`flex size-10 shrink-0 items-center justify-center rounded-md border text-sm font-medium transition-colors ${
                            isActive
                                ? 'border-gold-dark bg-gold-dark text-white'
                                : 'border-border text-gold-dark hover:border-gold hover:bg-muted'
                        }`}
                    >
                        {item}
                    </button>
                )
            })}

            <button
                type="button"
                aria-label="Следующая страница"
                disabled={page === lastPage}
                onClick={() => onPageChange(page + 1)}
                className={navigationClassName}
            >
                <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <path d="m9 18 6-6-6-6" />
                </svg>
            </button>
        </nav>
    )
}
