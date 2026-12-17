import type { MetalType } from '@/types/product'
import type { StoneType } from '@/types/stone'

export type CatalogSort =
    'default' | 'price-asc' | 'price-desc' | 'name-asc' | 'name-desc' | 'newest'

export type StoneFilter = StoneType | 'none'

export interface CatalogFilters {
    search: string
    category: string
    metals: MetalType[]
    purities: number[]
    stones: StoneFilter[]
    collections: string[]
    minPrice: number | null
    maxPrice: number | null
    isNew: boolean
    sort: CatalogSort
    page: number
    perPage: number
}

export interface CatalogSortOption {
    value: CatalogSort
    label: string
}

export interface CatalogResult {
    total: number
    page: number
    perPage: number
    lastPage: number
}
