import { metals } from '@/config/metals'
import { goldColors } from '@/config/goldColors'

import { stones } from '@/data/stones'
import { collections } from '@/data/collections'
import { categories } from '@/data/categories'

import type { Product, ProductVariant } from '@/types/product'

interface ProductCharacteristicsProps {
    product: Product
    variant: ProductVariant
    ringSize: number | null
}

interface Characteristic {
    label: string
    value: string
}

interface CharacteristicListProps {
    items: Characteristic[]
}

function CharacteristicList({ items }: CharacteristicListProps) {
    return (
        <dl className="flex flex-col">
            {items.map(({ label, value }) => (
                <div
                    key={label}
                    className="border-border/50 grid grid-cols-2 items-start gap-4 border-b py-3 text-sm md:text-base"
                >
                    <dt className="text-secondary">{label}</dt>

                    <dd className="text-foreground text-right font-medium">{value}</dd>
                </div>
            ))}
        </dl>
    )
}

export function ProductCharacteristics({
    product,
    variant,
    ringSize,
}: ProductCharacteristicsProps) {
    const stoneNames = product.stones.map(
        (slug) => stones.find((stone) => stone.slug === slug)?.name ?? slug,
    )

    const collectionNames = product.collections.map(
        (slug) => collections.find((collection) => collection.slug === slug)?.name ?? slug,
    )

    const category = categories.find((item) => item.slug === product.category)

    const metalCharacteristics: Characteristic[] = [
        {
            label: 'Артикул',
            value: product.article,
        },
        {
            label: 'Металл',
            value: metals[variant.metal].label,
        },
        {
            label: 'Проба',
            value: String(variant.purity),
        },
        ...(variant.metal === 'gold'
            ? [
                  {
                      label: 'Цвет золота',
                      value: goldColors[variant.color].label,
                  },
              ]
            : []),
        ...(ringSize !== null
            ? [
                  {
                      label: 'Размер кольца',
                      value: ringSize.toLocaleString('ru-RU'),
                  },
              ]
            : []),
    ]

    const productCharacteristics: Characteristic[] = [
        {
            label: 'Вставки',
            value: stoneNames.length ? stoneNames.join(', ') : 'Без вставок',
        },
        ...(collectionNames.length
            ? [
                  {
                      label: 'Коллекция',
                      value: collectionNames.join(', '),
                  },
              ]
            : []),
        ...(category
            ? [
                  {
                      label: 'Категория',
                      value: category.name,
                  },
              ]
            : []),
        {
            label: 'Изготовление',
            value: 'На заказ',
        },
    ]

    return (
        <div className="grid gap-x-16 gap-y-0 lg:grid-cols-2">
            <CharacteristicList items={metalCharacteristics} />

            <CharacteristicList items={productCharacteristics} />
        </div>
    )
}
