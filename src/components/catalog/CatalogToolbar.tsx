import { catalogSortOptions } from '@/config/catalog'
import type { CatalogSort } from '@/types/catalog'

interface CatalogToolbarProps {
    total: number
    sort: CatalogSort
    onSortChange: (sort: CatalogSort) => void
}

export function CatalogToolbar({ total, sort, onSortChange }: CatalogToolbarProps) {
    return (
        <div className="border-border/60 mb-6 flex flex-wrap items-center justify-between gap-4 border-b pb-4">
            <p aria-live="polite" className="text-secondary text-sm">
                Найдено изделий: <span className="text-foreground font-medium">{total}</span>
            </p>

            <select
                value={sort}
                aria-label="Сортировка товаров"
                onChange={(event) => onSortChange(event.target.value as CatalogSort)}
                className="border-border text-foreground focus:border-gold h-11 max-w-full cursor-pointer rounded-md border bg-white px-4 text-sm outline-none"
            >
                {catalogSortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    )
}
