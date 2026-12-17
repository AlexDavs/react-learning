import { metals } from '@/config/metals'

import type { CatalogFilters, CatalogSortOption } from '@/types/catalog'

export const CATALOG_PER_PAGE = 12

export const CATALOG_MIN_PRICE = 10_000

export const CATALOG_PRICE_STEP = 1000

export const catalogPageSizes = [12, 24, 48] as const

export const metalPurities = [
    ...new Set(Object.values(metals).flatMap((metal) => metal.purities)),
].sort((a, b) => a - b)

export const catalogSortOptions: CatalogSortOption[] = [
    {
        value: 'default',
        label: 'По умолчанию',
    },
    {
        value: 'price-asc',
        label: 'Сначала дешевле',
    },
    {
        value: 'price-desc',
        label: 'Сначала дороже',
    },
    {
        value: 'name-asc',
        label: 'По названию: А — Я',
    },
    {
        value: 'name-desc',
        label: 'По названию: Я — А',
    },
    {
        value: 'newest',
        label: 'Сначала новинки',
    },
]

export const defaultCatalogFilters: CatalogFilters = {
    search: '',
    category: '',
    metals: [],
    purities: [],
    stones: [],
    collections: [],
    minPrice: null,
    maxPrice: null,
    isNew: false,
    sort: 'default',
    page: 1,
    perPage: CATALOG_PER_PAGE,
}
