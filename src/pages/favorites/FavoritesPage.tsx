import { Link } from 'react-router'

import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Icon } from '@/components/ui/Icon'
import { ProductCard } from '@/components/product/ProductCard'

import { products } from '@/data/products'

import { useFavoritesStore } from '@/stores/useFavoritesStore'

export function FavoritesPage() {
    const favoriteIds = useFavoritesStore((state) => state.favoriteIds)

    const clearFavorites = useFavoritesStore((state) => state.clearFavorites)

    const favoriteProducts = products.filter(
        (product) => favoriteIds.includes(product.id) && product.variants.length > 0,
    )

    return (
        <section className="page-container py-6 md:py-10">
            <Breadcrumbs items={[{ label: 'Избранное' }]} />

            <div className="mt-6 mb-8">
                <h1 className="text-3xl font-medium md:text-4xl">Избранное</h1>

                <p className="text-secondary mt-3 text-sm md:text-base">
                    Ваши любимые украшения в одном месте.
                </p>
            </div>

            {favoriteProducts.length > 0 ? (
                <>
                    <div className="border-border/60 mb-6 flex flex-wrap items-center justify-between gap-4 border-b pb-4">
                        <p className="text-secondary text-sm" aria-live="polite">
                            Изделий: {favoriteProducts.length}
                        </p>

                        <button
                            type="button"
                            onClick={clearFavorites}
                            className="text-gold-dark hover:text-dark cursor-pointer text-sm font-medium transition-colors hover:underline"
                        >
                            Очистить избранное
                        </button>
                    </div>

                    <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 md:grid-cols-3 md:gap-5 xl:grid-cols-4">
                        {favoriteProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </>
            ) : (
                <div className="flex min-h-96 flex-col items-center justify-center px-4 py-12 text-center">
                    <div className="bg-muted text-gold-dark mb-6 flex size-24 items-center justify-center rounded-full">
                        <Icon name="heart" size={44} />
                    </div>

                    <h2 className="text-2xl font-medium md:text-3xl">
                        В избранном пока ничего нет
                    </h2>

                    <p className="text-secondary mt-4 max-w-md leading-relaxed">
                        Добавляйте понравившиеся украшения в избранное, чтобы вернуться к ним в
                        любое удобное время.
                    </p>

                    <Link
                        to="/catalog"
                        className="bg-gold-dark hover:bg-dark-light mt-8 rounded-full px-8 py-3 font-medium text-white transition-colors"
                    >
                        Перейти в каталог
                    </Link>
                </div>
            )}
        </section>
    )
}
