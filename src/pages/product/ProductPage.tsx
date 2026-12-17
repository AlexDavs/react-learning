import { useState } from 'react'
import { Link, useParams } from 'react-router'

import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { ProductGallery } from '@/components/product/ProductGallery'
import { ProductInformation } from '@/components/product/ProductInformation'
import { ProductTabs } from '@/components/product/ProductTabs'
import { RelatedProducts } from '@/components/product/RelatedProducts'

import { categories } from '@/data/categories'

import { useProductVariant } from '@/hooks/useProductVariant'
import { getProductBySlug } from '@/utils/getProductBySlug'

import type { Product } from '@/types/product'

interface ProductDetailsProps {
    product: Product
}

function ProductDetails({ product }: ProductDetailsProps) {
    const [ringSize, setRingSize] = useState<number | null>(null)
    const [favoriteIds, setFavoriteIds] = useState<number[]>([])
    const [orderPreview, setOrderPreview] = useState(false)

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

    function handleFavoriteToggle(productId: number) {
        setFavoriteIds((current) =>
            current.includes(productId)
                ? current.filter((id) => id !== productId)
                : [...current, productId],
        )
    }

    function handleOrder() {
        if (requiresRingSize && ringSize === null) {
            return
        }

        setOrderPreview(true)

        console.log('Selected product:', {
            productId: product.id,
            variantId: variant.id,
            metal: variant.metal,
            purity: variant.purity,
            color: variant.color,
            size: requiresRingSize ? ringSize : null,
            quantity: 1,
            price: variant.price,
        })
    }

    return (
        <section className="page-container py-6 md:py-10">
            {/* Хлебные крошки */}
            <Breadcrumbs
                items={[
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
                    },
                ]}
            />

            {/* Основная информация */}
            <div className="mt-8 grid items-start gap-8 lg:grid-cols-2 lg:gap-16">
                {/* Галерея фотографий */}
                <div className="min-w-0 lg:sticky lg:top-6">
                    <ProductGallery
                        key={variant.id}
                        images={[variant.image, ...(variant.images ?? [])]}
                        productName={product.name}
                    />
                </div>

                {/* Информация и характеристики */}
                <div className="min-w-0">
                    <ProductInformation
                        product={product}
                        variant={variant}
                        availableMetals={availableMetals}
                        availablePurities={availablePurities}
                        availableGoldColors={availableGoldColors}
                        ringSize={ringSize}
                        requiresRingSize={requiresRingSize}
                        isFavorite={favoriteIds.includes(product.id)}
                        onMetalChange={(metal) => {
                            selectMetal(metal)
                            setOrderPreview(false)
                        }}
                        onPurityChange={(purity) => {
                            selectPurity(purity)
                            setOrderPreview(false)
                        }}
                        onGoldColorChange={(color) => {
                            selectGoldColor(color)
                            setOrderPreview(false)
                        }}
                        onRingSizeChange={(size) => {
                            setRingSize(size)
                            setOrderPreview(false)
                        }}
                        onFavoriteToggle={() => handleFavoriteToggle(product.id)}
                        onOrder={handleOrder}
                    />

                    {orderPreview && (
                        <p
                            role="status"
                            className="border-border bg-muted text-gold-dark mt-4 rounded-lg border p-4 text-sm"
                        >
                            Вариант изделия выбран. Оформление заказа будет доступно после
                            подключения корзины.
                        </p>
                    )}
                </div>
            </div>

            {/* Вкладки изделия */}
            <ProductTabs product={product} variant={variant} ringSize={ringSize} />

            {/* Похожие изделия */}
            <RelatedProducts
                product={product}
                favoriteIds={favoriteIds}
                onFavoriteToggle={handleFavoriteToggle}
            />
        </section>
    )
}

function ProductNotFound() {
    return (
        <section className="page-container py-20">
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
