import {
    catalogPageSizes,
    catalogSortOptions,
    defaultCatalogFilters,
    metalPurities,
} from '@/config/catalog'

import { metals } from '@/config/metals'

import type { CatalogFilters, CatalogSort } from '@/types/catalog'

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

export function parseCatalogSearchParams(params: URLSearchParams, category = ''): CatalogFilters {
    const selectedMetals = [...new Set((params.get('metals') ?? '').split(',').filter(isMetalType))]

    const purities = [
        ...new Set(
            (params.get('purities') ?? '')
                .split(',')
                .map(Number)
                .filter((purity) => metalPurities.includes(purity)),
        ),
    ]

    const sort = params.get('sort') ?? 'default'

    const perPage = catalogPageSizes.find((size) => size === Number(params.get('per_page')))

    return {
        search: params.get('search') ?? '',
        category,
        metals: selectedMetals,
        purities,
        minPrice: parsePrice(params.get('min_price')),
        maxPrice: parsePrice(params.get('max_price')),
        isNew: params.get('new') === 'true',
        sort: isCatalogSort(sort) ? sort : 'default',
        page: parsePage(params.get('page')),
        perPage: perPage ?? defaultCatalogFilters.perPage,
    }
}

export function serializeCatalogSearchParams(filters: CatalogFilters): URLSearchParams {
    const params = new URLSearchParams()

    if (filters.search) {
        params.set('search', filters.search)
    }

    if (filters.metals.length) {
        params.set('metals', filters.metals.join(','))
    }

    if (filters.purities.length) {
        params.set('purities', filters.purities.join(','))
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

    if (filters.perPage !== defaultCatalogFilters.perPage) {
        params.set('per_page', String(filters.perPage))
    }

    return params
}
