import { useParams, useSearchParams } from 'react-router'

import { defaultCatalogFilters } from '@/config/catalog'
import { metals } from '@/config/metals'

import { parseCatalogSearchParams, serializeCatalogSearchParams } from '@/utils/catalogSearchParams'

import type { CatalogFilters } from '@/types/catalog'
import type { MetalType } from '@/types/product'

type FilterUpdates = Partial<Omit<CatalogFilters, 'category'>>

export function useCatalogFilters() {
    const { categorySlug } = useParams()

    const [searchParams, setSearchParams] = useSearchParams()

    const category = categorySlug ?? ''

    const filters = parseCatalogSearchParams(searchParams, category)

    function updateFilters(updates: FilterUpdates, replace = false) {
        setSearchParams(
            (currentParams) => {
                const current = parseCatalogSearchParams(currentParams, category)

                const next = {
                    ...current,
                    ...updates,
                    page: updates.page ?? 1,
                }

                return serializeCatalogSearchParams(next)
            },
            { replace },
        )
    }

    function toggleMetal(metal: MetalType) {
        const selectedMetals = filters.metals.includes(metal)
            ? filters.metals.filter((item) => item !== metal)
            : [...filters.metals, metal]

        const availablePurities = selectedMetals.flatMap((item) => metals[item].purities)

        updateFilters({
            metals: selectedMetals,
            purities: filters.purities.filter((purity) => availablePurities.includes(purity)),
        })
    }

    function togglePurity(purity: number) {
        updateFilters({
            purities: filters.purities.includes(purity)
                ? filters.purities.filter((item) => item !== purity)
                : [...filters.purities, purity],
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
        filters.metals.length ||
        filters.purities.length ||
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
        resetFilters,
    }
}
