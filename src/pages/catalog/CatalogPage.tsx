import { useState } from 'react'
import { Link } from 'react-router'

import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { CatalogSidebar } from '@/components/catalog/CatalogSidebar'
import { CatalogToolbar } from '@/components/catalog/CatalogToolbar'
import { CatalogEmpty } from '@/components/catalog/CatalogEmpty'
import { ProductGrid } from '@/components/catalog/ProductGrid'
import { MobileCatalogFilters } from '@/components/catalog/MobileCatalogFilters'

import { useCatalogFilters } from '@/hooks/useCatalogFilters'

import { filterProducts } from '@/utils/filterProducts'
import { getPriceRange } from '@/utils/getPriceRange'

import { categories } from '@/data/categories'
import { products } from '@/data/products'

const priceRange = getPriceRange(products)

export function CatalogPage() {
    const { filters, hasActiveFilters, updateFilters, toggleMetal, togglePurity, resetFilters } =
        useCatalogFilters()

    const [favoriteIds, setFavoriteIds] = useState<number[]>([])

    const category = categories.find((item) => item.slug === filters.category)

    const filteredProducts = filterProducts(products, filters)

    const sidebarProps = {
        filters,
        priceRange,
        hasActiveFilters,
        onUpdate: updateFilters,
        onToggleMetal: toggleMetal,
        onTogglePurity: togglePurity,
        onReset: resetFilters,
    }

    function toggleFavorite(productId: number) {
        setFavoriteIds((current) =>
            current.includes(productId)
                ? current.filter((id) => id !== productId)
                : [...current, productId],
        )
    }

    if (filters.category && !category) {
        return (
            <section className="page-container py-12">
                <CatalogEmpty
                    title="Категория не найдена"
                    description="Выберите другую категорию украшений."
                />

                <div className="text-center">
                    <Link to="/catalog" className="text-gold-dark hover:underline">
                        Вернуться в каталог
                    </Link>
                </div>
            </section>
        )
    }

    return (
        <section className="page-container py-6 md:py-10">
            <Breadcrumbs
                items={
                    category
                        ? [
                              {
                                  label: 'Каталог',
                                  path: '/catalog',
                              },
                              {
                                  label: category.name,
                              },
                          ]
                        : [
                              {
                                  label: 'Каталог',
                              },
                          ]
                }
            />

            {/* Заголовок каталога */}
            <div className="mt-6 mb-8">
                <h1 className="text-3xl font-medium md:text-4xl">
                    {category?.name ?? 'Каталог украшений'}
                </h1>

                <p className="text-secondary mt-3 text-sm md:text-base">
                    Ювелирные изделия, созданные специально для вас. Изготавливаем украшения на
                    заказ.
                </p>
            </div>

            {/* Основная область каталога */}
            <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)] 2xl:grid-cols-[290px_minmax(0,1fr)]">
                {/* Десктопные фильтры */}
                <aside className="border-border/60 hidden border-r pr-6 lg:block">
                    <CatalogSidebar {...sidebarProps} />
                </aside>

                {/* Список изделий */}
                <div className="min-w-0">
                    {/* Мобильные фильтры */}
                    <div className="mb-5 lg:hidden">
                        <MobileCatalogFilters {...sidebarProps} total={filteredProducts.length} />
                    </div>

                    {/* Сортировка и количество изделий */}
                    <CatalogToolbar
                        total={filteredProducts.length}
                        sort={filters.sort}
                        onSortChange={(sort) => updateFilters({ sort })}
                    />

                    {/* Карточки изделий */}
                    <div className="mt-6">
                        {filteredProducts.length > 0 ? (
                            <ProductGrid
                                products={filteredProducts}
                                favoriteIds={favoriteIds}
                                onFavoriteToggle={toggleFavorite}
                            />
                        ) : (
                            <CatalogEmpty onReset={resetFilters} />
                        )}
                    </div>
                </div>
            </div>
        </section>
    )
}
