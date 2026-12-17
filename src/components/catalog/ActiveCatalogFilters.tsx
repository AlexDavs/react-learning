import { metals } from '@/config/metals'
import { stones } from '@/data/stones'
import { collections } from '@/data/collections'

import { formatPrice } from '@/utils/formatPrice'
import { Icon } from '@/components/ui/Icon'

import type { CatalogFilters } from '@/types/catalog'

type FilterUpdates = Partial<Omit<CatalogFilters, 'category'>>

interface ActiveCatalogFiltersProps {
    filters: CatalogFilters
    onUpdate: (updates: FilterUpdates) => void
    onReset: () => void
}

interface ActiveFilter {
    id: string
    label: string
    onRemove: () => void
}

export function ActiveCatalogFilters({ filters, onUpdate, onReset }: ActiveCatalogFiltersProps) {
    const activeFilters: ActiveFilter[] = []

    // Поиск
    if (filters.search.trim()) {
        activeFilters.push({
            id: 'search',
            label: `Поиск: ${filters.search.trim()}`,
            onRemove: () => onUpdate({ search: '' }),
        })
    }

    // Металлы
    filters.metals.forEach((metal) => {
        activeFilters.push({
            id: `metal-${metal}`,
            label: metals[metal].label,
            onRemove: () => {
                const selectedMetals = filters.metals.filter((item) => item !== metal)

                const availablePurities = selectedMetals.flatMap((item) => metals[item].purities)

                onUpdate({
                    metals: selectedMetals,
                    purities: filters.purities.filter((purity) =>
                        availablePurities.includes(purity),
                    ),
                })
            },
        })
    })

    // Пробы металлов
    filters.purities.forEach((purity) => {
        activeFilters.push({
            id: `purity-${purity}`,
            label: `${purity} проба`,
            onRemove: () =>
                onUpdate({
                    purities: filters.purities.filter((item) => item !== purity),
                }),
        })
    })

    // Камни
    filters.stones.forEach((stone) => {
        const label =
            stone === 'none'
                ? 'Без вставок'
                : (stones.find((item) => item.slug === stone)?.name ?? stone)

        activeFilters.push({
            id: `stone-${stone}`,
            label,
            onRemove: () =>
                onUpdate({
                    stones: filters.stones.filter((item) => item !== stone),
                }),
        })
    })

    // Коллекции
    filters.collections.forEach((collection) => {
        const label = collections.find((item) => item.slug === collection)?.name ?? collection

        activeFilters.push({
            id: `collection-${collection}`,
            label,
            onRemove: () =>
                onUpdate({
                    collections: filters.collections.filter((item) => item !== collection),
                }),
        })
    })

    // Минимальная цена
    if (filters.minPrice !== null) {
        activeFilters.push({
            id: 'min-price',
            label: `От ${formatPrice(filters.minPrice)}`,
            onRemove: () => onUpdate({ minPrice: null }),
        })
    }

    // Максимальная цена
    if (filters.maxPrice !== null) {
        activeFilters.push({
            id: 'max-price',
            label: `До ${formatPrice(filters.maxPrice)}`,
            onRemove: () => onUpdate({ maxPrice: null }),
        })
    }

    // Новинки
    if (filters.isNew) {
        activeFilters.push({
            id: 'new',
            label: 'Только новинки',
            onRemove: () => onUpdate({ isNew: false }),
        })
    }

    if (activeFilters.length === 0) {
        return null
    }

    return (
        <div
            role="group"
            aria-label="Активные фильтры"
            className="flex flex-wrap items-center gap-2"
        >
            {activeFilters.map((filter) => (
                <button
                    key={filter.id}
                    type="button"
                    onClick={filter.onRemove}
                    aria-label={`Удалить фильтр: ${filter.label}`}
                    className="group border-border bg-muted text-gold-dark hover:border-gold flex min-h-9 max-w-full items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition-colors"
                >
                    <span className="min-w-0 truncate">{filter.label}</span>

                    <span className="group-hover:bg-gold-dark flex size-5 shrink-0 items-center justify-center rounded-full transition-colors group-hover:text-white">
                        <Icon name="close" size={14} />
                    </span>
                </button>
            ))}

            <button
                type="button"
                onClick={onReset}
                className="text-gold-dark min-h-9 px-2 text-sm underline-offset-4 transition-colors hover:underline"
            >
                Сбросить всё
            </button>
        </div>
    )
}
