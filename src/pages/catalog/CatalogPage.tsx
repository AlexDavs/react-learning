import { useEffect } from 'react'
import { Link, useLocation } from 'react-router'

import { Seo } from '@/components/seo/Seo'
import { BreadcrumbSeo } from '@/components/seo/BreadcrumbSeo'

import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { CatalogSidebar } from '@/components/catalog/CatalogSidebar'
import { CatalogToolbar } from '@/components/catalog/CatalogToolbar'
import { CatalogEmpty } from '@/components/catalog/CatalogEmpty'
import { CatalogPagination } from '@/components/catalog/CatalogPagination'
import { ProductGrid } from '@/components/catalog/ProductGrid'
import { MobileCatalogFilters } from '@/components/catalog/MobileCatalogFilters'
import { ActiveCatalogFilters } from '@/components/catalog/ActiveCatalogFilters'

import { useCatalogFilters } from '@/hooks/useCatalogFilters'

import { filterProducts } from '@/utils/filterProducts'
import { paginateProducts } from '@/utils/paginateProducts'
import { getPriceRange } from '@/utils/getPriceRange'

import { categories } from '@/data/categories'
import { products } from '@/data/products'

const priceRange = getPriceRange(products)

export function CatalogPage() {
    const { search } = useLocation()

    const {
        filters,
        hasActiveFilters,
        updateFilters,
        toggleMetal,
        togglePurity,
        toggleStone,
        toggleCollection,
        resetFilters,
    } = useCatalogFilters()

    const category = categories.find((item) => item.slug === filters.category)

    const seoTitle = category ? `${category.name} на заказ` : 'Каталог ювелирных украшений'

    const seoDescription = category
        ? `${category.name} из золота, серебра и платины. Индивидуальное изготовление ювелирных украшений с драгоценными камнями на заказ.`
        : 'Каталог ювелирных украшений из золота, серебра и платины. Кольца, серьги, колье, браслеты и обручальные кольца. Индивидуальное изготовление на заказ.'

    const canonical = category ? `/catalog/${category.slug}` : '/catalog'

    const breadcrumbItems = [
        {
            label: 'Каталог',
            path: '/catalog',
        },
        ...(category
            ? [
                  {
                      label: category.name,
                      path: `/catalog/${category.slug}`,
                  },
              ]
            : []),
    ]

    const filteredProducts = filterProducts(products, filters)

    const pagination = paginateProducts(filteredProducts, filters.page, filters.perPage)

    const currentPage = pagination.page
    const requestedPage = filters.page

    useEffect(() => {
        if (requestedPage !== currentPage) {
            updateFilters({ page: currentPage }, true)
        }
    }, [requestedPage, currentPage, updateFilters])

    const sidebarProps = {
        filters,
        priceRange,
        hasActiveFilters,
        onUpdate: updateFilters,
        onToggleMetal: toggleMetal,
        onTogglePurity: togglePurity,
        onToggleStone: toggleStone,
        onToggleCollection: toggleCollection,
        onReset: resetFilters,
    }

    function handlePageChange(page: number) {
        if (page === pagination.page) {
            return
        }

        updateFilters({ page })

        window.scrollTo({
            top: 0,
            behavior: 'instant',
        })
    }

    if (filters.category && !category) {
        return (
            <section className="page-container py-12">
                <Seo
                    title="Категория не найдена"
                    description="Запрашиваемая категория ювелирных украшений не найдена."
                    noIndex
                />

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
            <Seo
                title={seoTitle}
                description={seoDescription}
                canonical={canonical}
                image={category?.image}
                imageAlt={category?.name}
                noIndex={search.length > 0}
            />

            <BreadcrumbSeo items={breadcrumbItems} />

            <Breadcrumbs
                items={breadcrumbItems.map((item, index) =>
                    index === breadcrumbItems.length - 1 ? { label: item.label } : item,
                )}
            />

            <div className="mt-6 mb-8">
                <h1 className="text-3xl font-medium md:text-4xl">
                    {category?.name ?? 'Каталог украшений'}
                </h1>

                <p className="text-secondary mt-3 text-sm md:text-base">
                    Ювелирные изделия, созданные специально для вас. Изготавливаем украшения на
                    заказ.
                </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)] 2xl:grid-cols-[290px_minmax(0,1fr)]">
                <aside className="border-border/60 hidden border-r pr-6 lg:block">
                    <CatalogSidebar {...sidebarProps} />
                </aside>

                <div className="min-w-0">
                    <div className="mb-5 lg:hidden">
                        <MobileCatalogFilters {...sidebarProps} total={pagination.total} />
                    </div>

                    <CatalogToolbar
                        total={pagination.total}
                        sort={filters.sort}
                        perPage={filters.perPage}
                        onSortChange={(sort) => updateFilters({ sort })}
                        onPerPageChange={(perPage) => updateFilters({ perPage })}
                    />

                    {hasActiveFilters && (
                        <div className="mt-5">
                            <ActiveCatalogFilters
                                filters={filters}
                                onUpdate={updateFilters}
                                onReset={resetFilters}
                            />
                        </div>
                    )}

                    <div className="mt-6">
                        {pagination.total > 0 ? (
                            <>
                                <ProductGrid products={pagination.items} />

                                <div className="border-border/60 mt-10 flex flex-col items-center gap-4 border-t pt-6">
                                    <CatalogPagination
                                        page={pagination.page}
                                        lastPage={pagination.lastPage}
                                        onPageChange={handlePageChange}
                                    />

                                    <p className="text-secondary text-center text-sm">
                                        Показано {(pagination.page - 1) * pagination.perPage + 1}–
                                        {Math.min(
                                            pagination.page * pagination.perPage,
                                            pagination.total,
                                        )}{' '}
                                        из {pagination.total}
                                    </p>
                                </div>
                            </>
                        ) : (
                            <CatalogEmpty onReset={resetFilters} />
                        )}
                    </div>
                </div>
            </div>
        </section>
    )
}
