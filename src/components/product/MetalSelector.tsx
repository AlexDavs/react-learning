import { metals } from '@/config/metals'
import type { MetalType } from '@/types/product'

interface MetalSelectorProps {
    options: MetalType[]
    value: MetalType
    onChange: (metal: MetalType) => void
}

export function MetalSelector({ options, value, onChange }: MetalSelectorProps) {
    return (
        <fieldset>
            <legend className="mb-3 text-base font-medium">Металл</legend>

            <div className="flex flex-wrap gap-2">
                {options.map((metal) => {
                    const isSelected = value === metal

                    return (
                        <button
                            key={metal}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => onChange(metal)}
                            className={`flex h-11 items-center gap-2 rounded-md border px-4 text-sm transition-colors ${
                                isSelected
                                    ? 'border-gold-dark bg-muted text-gold-dark'
                                    : 'border-border hover:border-gold bg-white'
                            }`}
                        >
                            <span
                                className="size-5 rounded-full border border-black/10"
                                style={{
                                    backgroundColor: metals[metal].hex,
                                }}
                            />

                            {metals[metal].label}
                        </button>
                    )
                })}
            </div>
        </fieldset>
    )
}
