import { goldColors } from '@/config/goldColors'
import type { GoldColor } from '@/types/product'

interface GoldColorSelectorProps {
    options: GoldColor[]
    value: GoldColor
    onChange: (color: GoldColor) => void
}

export function GoldColorSelector({ options, value, onChange }: GoldColorSelectorProps) {
    return (
        <fieldset>
            <legend className="mb-3 text-base font-medium">Цвет золота</legend>

            <div className="flex flex-wrap gap-3">
                {options.map((color) => {
                    const isSelected = value === color

                    return (
                        <button
                            key={color}
                            type="button"
                            title={goldColors[color].label}
                            aria-label={goldColors[color].label}
                            aria-pressed={isSelected}
                            onClick={() => onChange(color)}
                            className={`flex size-11 items-center justify-center rounded-full border-2 transition-colors ${
                                isSelected
                                    ? 'border-gold-dark'
                                    : 'hover:border-border border-transparent'
                            }`}
                        >
                            <span
                                className="size-8 rounded-full border border-black/10"
                                style={{
                                    backgroundColor: goldColors[color].hex,
                                }}
                            />
                        </button>
                    )
                })}
            </div>

            <p className="text-secondary mt-2 text-sm">{goldColors[value].label}</p>
        </fieldset>
    )
}
