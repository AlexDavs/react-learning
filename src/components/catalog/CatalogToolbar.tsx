import { catalogPageSizes, catalogSortOptions } from '@/config/catalog'

import type { CatalogSort } from '@/types/catalog'

interface CatalogToolbarProps {
    total: number
    sort: CatalogSort
    perPage: number
    onSortChange: (sort: CatalogSort) => void
    onPerPageChange: (perPage: number) => void
}

const selectClassName =
    'h-11 rounded-md border border-border bg-white px-3 text-sm text-foreground outline-none transition-colors focus:border-gold'

export function CatalogToolbar({
    total,
    sort,
    perPage,
    onSortChange,
    onPerPageChange,
}: CatalogToolbarProps) {
    return (
        <div className="flex flex-wrap items-center justify-between gap-4">
            <p aria-live="polite" className="text-secondary text-sm">
                Найдено изделий: <span className="text-foreground font-medium">{total}</span>
            </p>

            <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto">
                <select
                    aria-label="Сортировка изделий"
                    value={sort}
                    onChange={(event) => onSortChange(event.target.value as CatalogSort)}
                    className={`${selectClassName} min-w-0 flex-1 sm:flex-none`}
                >
                    {catalogSortOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>

                <div className="flex items-center gap-2">
                    <label
                        htmlFor="catalog-per-page"
                        className="text-secondary hidden text-sm xl:block"
                    >
                        На странице:
                    </label>

                    <select
                        id="catalog-per-page"
                        aria-label="Количество изделий на странице"
                        value={perPage}
                        onChange={(event) => onPerPageChange(Number(event.target.value))}
                        className={selectClassName}
                    >
                        {catalogPageSizes.map((size) => (
                            <option key={size} value={size}>
                                {size}
                            </option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    )
}
