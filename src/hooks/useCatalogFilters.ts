import { useParams, useSearchParams } from 'react-router'

import { defaultCatalogFilters } from '@/config/catalog'
import { metals } from '@/config/metals'

import { parseCatalogSearchParams, serializeCatalogSearchParams } from '@/utils/catalogSearchParams'

import type { CatalogFilters, StoneFilter } from '@/types/catalog'
import type { MetalType } from '@/types/product'

type FilterUpdates = Partial<Omit<CatalogFilters, 'category'>>

function toggleValue<T>(items: T[], value: T): T[] {
    return items.includes(value) ? items.filter((item) => item !== value) : [...items, value]
}

export function useCatalogFilters() {
    const { categorySlug } = useParams()
    const [searchParams, setSearchParams] = useSearchParams()

    const category = categorySlug ?? ''

    const filters = parseCatalogSearchParams(searchParams, category)

    function updateFilters(updates: FilterUpdates, replace = false) {
        setSearchParams(
            (currentParams) => {
                const currentFilters = parseCatalogSearchParams(currentParams, category)

                const nextFilters: CatalogFilters = {
                    ...currentFilters,
                    ...updates,
                    page: updates.page ?? 1,
                }

                return serializeCatalogSearchParams(nextFilters)
            },
            { replace },
        )
    }

    function toggleMetal(metal: MetalType) {
        const selectedMetals = toggleValue(filters.metals, metal)

        const availablePurities = selectedMetals.flatMap((item) => metals[item].purities)

        updateFilters({
            metals: selectedMetals,
            purities: filters.purities.filter((purity) => availablePurities.includes(purity)),
        })
    }

    function togglePurity(purity: number) {
        updateFilters({
            purities: toggleValue(filters.purities, purity),
        })
    }

    function toggleStone(stone: StoneFilter) {
        updateFilters({
            stones: toggleValue(filters.stones, stone),
        })
    }

    function toggleCollection(collection: string) {
        updateFilters({
            collections: toggleValue(filters.collections, collection),
        })
    }

    function resetFilters() {
        setSearchParams(
            serializeCatalogSearchParams({
                ...defaultCatalogFilters,
                category,
            }),
        )
    }

    const hasActiveFilters = Boolean(
        filters.search.trim() ||
        filters.metals.length > 0 ||
        filters.purities.length > 0 ||
        filters.stones.length > 0 ||
        filters.collections.length > 0 ||
        filters.minPrice !== null ||
        filters.maxPrice !== null ||
        filters.isNew,
    )

    return {
        filters,
        hasActiveFilters,
        updateFilters,
        toggleMetal,
        togglePurity,
        toggleStone,
        toggleCollection,
        resetFilters,
    }
}
