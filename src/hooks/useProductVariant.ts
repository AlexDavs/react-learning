import { useState } from 'react'

import type { GoldColor, MetalType, ProductVariant } from '@/types/product'

function getCheapestVariant(variants: ProductVariant[]): ProductVariant | undefined {
    return variants.reduce<ProductVariant | undefined>(
        (cheapest, variant) => (!cheapest || variant.price < cheapest.price ? variant : cheapest),
        undefined,
    )
}

export function useProductVariant(variants: ProductVariant[]) {
    const [selectedVariantId, setSelectedVariantId] = useState<number | null>(
        () => getCheapestVariant(variants)?.id ?? null,
    )

    const selectedVariant =
        variants.find((variant) => variant.id === selectedVariantId) ?? getCheapestVariant(variants)

    const availableMetals = [...new Set(variants.map((variant) => variant.metal))]

    const metalVariants = variants.filter((variant) => variant.metal === selectedVariant?.metal)

    const availablePurities = [...new Set(metalVariants.map((variant) => variant.purity))].sort(
        (a, b) => a - b,
    )

    const availableGoldColors = [
        ...new Set(
            metalVariants.flatMap((variant) =>
                variant.metal === 'gold' && variant.purity === selectedVariant?.purity
                    ? [variant.color]
                    : [],
            ),
        ),
    ]

    function selectMetal(metal: MetalType) {
        if (selectedVariant?.metal === metal) {
            return
        }

        const matchingVariants = variants.filter((variant) => variant.metal === metal)

        const nextVariant = getCheapestVariant(matchingVariants)

        if (nextVariant) {
            setSelectedVariantId(nextVariant.id)
        }
    }

    function selectPurity(purity: number) {
        const matchingVariants = metalVariants.filter((variant) => variant.purity === purity)

        const nextVariant =
            matchingVariants.find((variant) => variant.color === selectedVariant?.color) ??
            getCheapestVariant(matchingVariants)

        if (nextVariant) {
            setSelectedVariantId(nextVariant.id)
        }
    }

    function selectGoldColor(color: GoldColor) {
        const nextVariant = metalVariants.find(
            (variant) =>
                variant.metal === 'gold' &&
                variant.purity === selectedVariant?.purity &&
                variant.color === color,
        )

        if (nextVariant) {
            setSelectedVariantId(nextVariant.id)
        }
    }

    return {
        selectedVariant,
        availableMetals,
        availablePurities,
        availableGoldColors,
        selectMetal,
        selectPurity,
        selectGoldColor,
    }
}
