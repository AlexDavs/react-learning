import { goldColors } from '@/config/goldColors'
import type { ProductVariant } from '@/types/product'

interface GoldColorSelectorProps {
    variants: ProductVariant[]
    selectedId: number
    onChange: (variantId: number) => void
}

export function GoldColorSelector({ variants, selectedId, onChange }: GoldColorSelectorProps) {
    return (
        <div role="group" aria-label="Цвет золота" className="flex flex-wrap items-center gap-2">
            {variants.map((variant) => {
                const color = goldColors[variant.color]
                const isSelected = selectedId === variant.id

                return (
                    <button
                        key={variant.id}
                        type="button"
                        title={color.label}
                        aria-label={color.label}
                        aria-pressed={isSelected}
                        onClick={() => onChange(variant.id)}
                        className={`flex size-8 items-center justify-center rounded-full border transition-colors ${
                            isSelected
                                ? 'border-gold-dark'
                                : 'hover:border-border border-transparent'
                        }`}
                    >
                        <span
                            className="size-5 rounded-full border border-black/10"
                            style={{
                                backgroundColor: color.hex,
                            }}
                        />
                    </button>
                )
            })}
        </div>
    )
}
