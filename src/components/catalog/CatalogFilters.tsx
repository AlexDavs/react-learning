import { PriceRangeFilter } from '@/components/catalog/PriceRangeFilter'

import { CATALOG_PRICE_STEP } from '@/config/catalog'
import { metals } from '@/config/metals'

import type { CatalogFilters as CatalogFiltersState } from '@/types/catalog'
import type { MetalType } from '@/types/product'

interface CatalogFiltersProps {
    filters: CatalogFiltersState
    hasActiveFilters: boolean

    priceRange: {
        min: number
        max: number
    }

    onUpdate: (updates: Partial<Omit<CatalogFiltersState, 'category'>>, replace?: boolean) => void

    onToggleMetal: (metal: MetalType) => void
    onTogglePurity: (purity: number) => void
    onReset: () => void
}

const checkboxClassName = 'size-4 shrink-0 cursor-pointer accent-gold-dark'

export function CatalogFilters({
    filters,
    hasActiveFilters,
    priceRange,
    onUpdate,
    onToggleMetal,
    onTogglePurity,
    onReset,
}: CatalogFiltersProps) {
    const metalTypes = Object.keys(metals) as MetalType[]

    const availablePurities = [
        ...new Set(filters.metals.flatMap((metal) => metals[metal].purities)),
    ].sort((a, b) => a - b)

    return (
        <div className="flex flex-col gap-6">
            {/* Поиск */}
            <div className="flex flex-col gap-3">
                <label htmlFor="catalog-search" className="text-lg font-medium">
                    Поиск
                </label>

                <input
                    id="catalog-search"
                    type="search"
                    value={filters.search}
                    placeholder="Название или артикул"
                    onChange={(event) =>
                        onUpdate(
                            {
                                search: event.target.value,
                            },
                            true,
                        )
                    }
                    className="border-border focus:border-gold h-11 w-full rounded-md border bg-white px-3 text-sm transition-colors outline-none"
                />
            </div>

            {/* Цена */}
            <PriceRangeFilter
                min={priceRange.min}
                max={priceRange.max}
                minPrice={filters.minPrice}
                maxPrice={filters.maxPrice}
                step={CATALOG_PRICE_STEP}
                onChange={(minPrice, maxPrice) =>
                    onUpdate({
                        minPrice,
                        maxPrice,
                    })
                }
            />

            {/* Металл */}
            <fieldset className="border-border/60 border-b pb-6">
                <legend className="mb-4 text-lg font-medium">Металл</legend>

                <div className="flex flex-col gap-3">
                    {metalTypes.map((metal) => (
                        <label
                            key={metal}
                            className="flex cursor-pointer items-center gap-3 text-sm"
                        >
                            <input
                                type="checkbox"
                                checked={filters.metals.includes(metal)}
                                onChange={() => onToggleMetal(metal)}
                                className={checkboxClassName}
                            />

                            <span
                                className="size-5 rounded-full border border-black/10"
                                style={{
                                    backgroundColor: metals[metal].hex,
                                }}
                            />

                            {metals[metal].label}
                        </label>
                    ))}
                </div>
            </fieldset>

            {/* Проба металла */}
            {filters.metals.length > 0 && (
                <fieldset className="border-border/60 border-b pb-6">
                    <legend className="mb-4 text-lg font-medium">Проба металла</legend>

                    <div className="grid grid-cols-3 gap-2">
                        {availablePurities.map((purity) => {
                            const isSelected = filters.purities.includes(purity)

                            return (
                                <button
                                    key={purity}
                                    type="button"
                                    aria-pressed={isSelected}
                                    onClick={() => onTogglePurity(purity)}
                                    className={`rounded-md border px-2 py-2 text-sm transition-colors ${
                                        isSelected
                                            ? 'border-gold bg-muted text-gold-dark'
                                            : 'border-border hover:border-gold bg-white'
                                    }`}
                                >
                                    {purity}
                                </button>
                            )
                        })}
                    </div>
                </fieldset>
            )}

            {/* Дополнительные фильтры */}
            <fieldset className="border-border/60 border-b pb-6">
                <legend className="mb-4 text-lg font-medium">Дополнительно</legend>

                <label className="flex cursor-pointer items-center gap-3 text-sm">
                    <input
                        type="checkbox"
                        checked={filters.isNew}
                        onChange={(event) =>
                            onUpdate({
                                isNew: event.target.checked,
                            })
                        }
                        className={checkboxClassName}
                    />
                    Только новинки
                </label>
            </fieldset>

            {/* Сброс фильтров */}
            <button
                type="button"
                disabled={!hasActiveFilters}
                onClick={onReset}
                className="border-gold text-gold-dark hover:bg-muted h-11 w-full rounded-full border text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-40"
            >
                Сбросить фильтры
            </button>
        </div>
    )
}
