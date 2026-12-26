import { useState } from 'react'
import { Link, useParams } from 'react-router'

import { Seo } from '@/components/seo/Seo'
import { ProductSeo } from '@/components/seo/ProductSeo'
import { BreadcrumbSeo } from '@/components/seo/BreadcrumbSeo'

import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { ProductGallery } from '@/components/product/ProductGallery'
import { ProductInformation } from '@/components/product/ProductInformation'
import { ProductTabs } from '@/components/product/ProductTabs'
import { RelatedProducts } from '@/components/product/RelatedProducts'
import { AddToCartNotice } from '@/components/product/AddToCartNotice'

import { categories } from '@/data/categories'

import { useProductVariant } from '@/hooks/useProductVariant'

import { useFavoritesStore } from '@/stores/useFavoritesStore'
import { useCartStore } from '@/stores/useCartStore'

import { getProductBySlug } from '@/utils/getProductBySlug'
import { getCartItemId } from '@/utils/getCartItemId'

import { CART_MAX_QUANTITY } from '@/config/cart'

import type { Product } from '@/types/product'

interface ProductDetailsProps {
    product: Product
}

function ProductDetails({ product }: ProductDetailsProps) {
    const [ringSize, setRingSize] = useState<number | null>(null)
    const [isAddedToCart, setIsAddedToCart] = useState(false)
    const [cartError, setCartError] = useState<string | null>(null)

    const isFavorite = useFavoritesStore((state) => state.favoriteIds.includes(product.id))

    const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite)

    const addItem = useCartStore((state) => state.addItem)

    const {
        selectedVariant,
        availableMetals,
        availablePurities,
        availableGoldColors,
        selectMetal,
        selectPurity,
        selectGoldColor,
    } = useProductVariant(product.variants)

    const category = categories.find((item) => item.slug === product.category)

    const requiresRingSize = ['rings', 'wedding-rings'].includes(product.category)

    if (!selectedVariant) {
        return <ProductNotFound />
    }

    const variant = selectedVariant

    const productPath = `/product/${product.slug}`

    const seoDescription =
        product.description.trim() ||
        `${product.name}. Индивидуальное изготовление ювелирных украшений на заказ.`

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
        {
            label: product.name,
            path: productPath,
        },
    ]

    function resetCartNotice() {
        setIsAddedToCart(false)
        setCartError(null)
    }

    function handleAddToCart() {
        resetCartNotice()

        if (requiresRingSize && ringSize === null) {
            setCartError('Выберите размер кольца.')
            return
        }

        const size = requiresRingSize ? ringSize : null

        const itemId = getCartItemId(product.id, variant.id, size)

        const existingItem = useCartStore.getState().items.find((item) => item.id === itemId)

        if (existingItem && existingItem.quantity >= CART_MAX_QUANTITY) {
            setCartError('Достигнуто максимальное количество изделий этой конфигурации.')

            return
        }

        addItem({
            productId: product.id,
            variantId: variant.id,
            size,
            quantity: 1,
        })

        setIsAddedToCart(true)
    }

    return (
        <section className="page-container py-6 md:py-10">
            <Seo
                title={product.name}
                description={seoDescription}
                canonical={productPath}
                image={variant.image}
                imageAlt={product.name}
                type="product"
            />

            <ProductSeo product={product} variant={variant} />

            <BreadcrumbSeo items={breadcrumbItems} />

            <Breadcrumbs
                items={breadcrumbItems.map((item, index) =>
                    index === breadcrumbItems.length - 1 ? { label: item.label } : item,
                )}
            />

            <div className="mt-8 grid items-start gap-8 lg:grid-cols-2 lg:gap-16">
                <div className="min-w-0 lg:sticky lg:top-6">
                    <ProductGallery
                        key={variant.id}
                        images={[variant.image, ...(variant.images ?? [])]}
                        productName={product.name}
                    />
                </div>

                <div className="min-w-0">
                    <ProductInformation
                        product={product}
                        variant={variant}
                        availableMetals={availableMetals}
                        availablePurities={availablePurities}
                        availableGoldColors={availableGoldColors}
                        ringSize={ringSize}
                        requiresRingSize={requiresRingSize}
                        isFavorite={isFavorite}
                        onMetalChange={(metal) => {
                            selectMetal(metal)
                            resetCartNotice()
                        }}
                        onPurityChange={(purity) => {
                            selectPurity(purity)
                            resetCartNotice()
                        }}
                        onGoldColorChange={(color) => {
                            selectGoldColor(color)
                            resetCartNotice()
                        }}
                        onRingSizeChange={(size) => {
                            setRingSize(size)
                            resetCartNotice()
                        }}
                        onFavoriteToggle={() => toggleFavorite(product.id)}
                        onOrder={handleAddToCart}
                    />

                    {isAddedToCart && <AddToCartNotice onClose={resetCartNotice} />}

                    {cartError && (
                        <p
                            role="alert"
                            className="text-danger mt-4 rounded-lg border border-current p-4 text-sm"
                        >
                            {cartError}
                        </p>
                    )}
                </div>
            </div>

            <ProductTabs product={product} variant={variant} ringSize={ringSize} />

            <RelatedProducts product={product} />
        </section>
    )
}

function ProductNotFound() {
    return (
        <section className="page-container py-20">
            <Seo
                title="Изделие не найдено"
                description="Запрашиваемое ювелирное изделие не найдено."
                noIndex
            />

            <div className="flex flex-col items-center gap-5 text-center">
                <h1 className="text-3xl font-medium">Изделие не найдено</h1>

                <p className="text-secondary max-w-md">
                    Возможно, изделие было удалено или адрес страницы указан неверно.
                </p>

                <Link
                    to="/catalog"
                    className="bg-gold-dark hover:bg-dark-light rounded-full px-8 py-3 text-white transition-colors"
                >
                    Вернуться в каталог
                </Link>
            </div>
        </section>
    )
}

export function ProductPage() {
    const { slug } = useParams<{ slug: string }>()

    const product = slug ? getProductBySlug(slug) : undefined

    if (!product || product.variants.length === 0) {
        return <ProductNotFound />
    }

    return <ProductDetails key={product.id} product={product} />
}
