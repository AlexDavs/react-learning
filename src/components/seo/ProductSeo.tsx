import { JsonLd } from '@/components/seo/JsonLd'

import { seoConfig } from '@/config/seo'
import { metals } from '@/config/metals'
import { goldColors } from '@/config/goldColors'

import { categories } from '@/data/categories'
import { stones } from '@/data/stones'

import { getAbsoluteUrl } from '@/utils/getAbsoluteUrl'

import type { Product, ProductVariant } from '@/types/product'

interface ProductSeoProps {
    product: Product
    variant: ProductVariant
}

export function ProductSeo({ product, variant }: ProductSeoProps) {
    const url = getAbsoluteUrl(`/product/${product.slug}`)

    if (!url) {
        return null
    }

    const category = categories.find((item) => item.slug === product.category)

    const images = [...new Set([variant.image, ...(variant.images ?? [])])]
        .filter(Boolean)
        .map(getAbsoluteUrl)
        .filter((image): image is string => Boolean(image))

    const metalName = metals[variant.metal].label

    const colorName = variant.metal === 'gold' ? goldColors[variant.color].label : undefined

    const stoneNames = stones
        .filter((stone) => product.stones.includes(stone.slug))
        .map((stone) => stone.name)

    const additionalProperty = [
        {
            '@type': 'PropertyValue',
            name: 'Металл',
            value: metalName,
        },
        {
            '@type': 'PropertyValue',
            name: 'Проба',
            value: variant.purity,
        },
        ...(colorName
            ? [
                  {
                      '@type': 'PropertyValue',
                      name: 'Цвет золота',
                      value: colorName,
                  },
              ]
            : []),
        {
            '@type': 'PropertyValue',
            name: 'Вставки',
            value: stoneNames.length ? stoneNames.join(', ') : 'Без вставок',
        },
        {
            '@type': 'PropertyValue',
            name: 'Изготовление',
            value: 'На заказ',
        },
    ]

    const data = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        '@id': `${url}#product`,

        name: product.name,

        description: product.description,

        url,

        image: images,

        sku: product.article,

        category: category?.name,

        material: `${metalName} ${variant.purity} пробы`,

        color: colorName,

        additionalProperty,

        offers: {
            '@type': 'Offer',

            url,

            priceCurrency: seoConfig.currency,

            price: variant.price,

            itemCondition: 'https://schema.org/NewCondition',

            seller: {
                '@type': 'Organization',
                name: seoConfig.siteName,
            },
        },
    }

    return <JsonLd data={data} />
}
