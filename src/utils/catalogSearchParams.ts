import { CATALOG_PER_PAGE, catalogPageSizes, catalogSortOptions } from '@/config/catalog'

import { metals } from '@/config/metals'
import { stones } from '@/data/stones'
import { collections } from '@/data/collections'

import type { CatalogFilters, CatalogSort, StoneFilter } from '@/types/catalog'

import type { MetalType } from '@/types/product'

function parsePrice(value: string | null): number | null {
    if (value === null || value.trim() === '') {
        return null
    }

    const price = Number(value)

    return Number.isFinite(price) && price >= 0 ? price : null
}

function parsePage(value: string | null): number {
    const page = Number(value)

    return Number.isSafeInteger(page) && page > 0 ? page : 1
}

function isMetalType(value: string): value is MetalType {
    return Object.hasOwn(metals, value)
}

function isCatalogSort(value: string): value is CatalogSort {
    return catalogSortOptions.some((option) => option.value === value)
}

function isStoneFilter(value: string): value is StoneFilter {
    return value === 'none' || stones.some((stone) => stone.slug === value)
}

function isCollection(value: string): boolean {
    return collections.some((collection) => collection.slug === value)
}

function parseList(value: string | null): string[] {
    return [
        ...new Set(
            (value ?? '')
                .split(',')
                .map((item) => item.trim())
                .filter(Boolean),
        ),
    ]
}

export function parseCatalogSearchParams(params: URLSearchParams, category = ''): CatalogFilters {
    const selectedMetals = parseList(params.get('metals')).filter(isMetalType)

    const availablePurities = selectedMetals.flatMap((metal) => metals[metal].purities)

    const selectedPurities = [
        ...new Set(
            parseList(params.get('purities'))
                .map(Number)
                .filter((purity) => availablePurities.includes(purity)),
        ),
    ]

    const selectedStones = parseList(params.get('stones')).filter(isStoneFilter)

    const selectedCollections = parseList(params.get('collections')).filter(isCollection)

    const sort = params.get('sort') ?? 'default'

    const perPage = catalogPageSizes.find((size) => size === Number(params.get('per_page')))

    return {
        search: params.get('search') ?? '',
        category,
        metals: selectedMetals,
        purities: selectedPurities,
        stones: selectedStones,
        collections: selectedCollections,
        minPrice: parsePrice(params.get('min_price')),
        maxPrice: parsePrice(params.get('max_price')),
        isNew: params.get('new') === 'true',
        sort: isCatalogSort(sort) ? sort : 'default',
        page: parsePage(params.get('page')),
        perPage: perPage ?? CATALOG_PER_PAGE,
    }
}

export function serializeCatalogSearchParams(filters: CatalogFilters): URLSearchParams {
    const params = new URLSearchParams()

    if (filters.search) {
        params.set('search', filters.search)
    }

    if (filters.metals.length > 0) {
        params.set('metals', filters.metals.join(','))
    }

    if (filters.purities.length > 0) {
        params.set('purities', filters.purities.join(','))
    }

    if (filters.stones.length > 0) {
        params.set('stones', filters.stones.join(','))
    }

    if (filters.collections.length > 0) {
        params.set('collections', filters.collections.join(','))
    }

    if (filters.minPrice !== null) {
        params.set('min_price', String(filters.minPrice))
    }

    if (filters.maxPrice !== null) {
        params.set('max_price', String(filters.maxPrice))
    }

    if (filters.isNew) {
        params.set('new', 'true')
    }

    if (filters.sort !== 'default') {
        params.set('sort', filters.sort)
    }

    if (filters.page > 1) {
        params.set('page', String(filters.page))
    }

    if (filters.perPage !== CATALOG_PER_PAGE) {
        params.set('per_page', String(filters.perPage))
    }

    return params
}
