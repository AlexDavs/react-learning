interface PuritySelectorProps {
    options: number[]
    value: number
    onChange: (purity: number) => void
}

export function PuritySelector({ options, value, onChange }: PuritySelectorProps) {
    return (
        <fieldset>
            <legend className="mb-3 text-base font-medium">Проба металла</legend>

            <div className="flex flex-wrap gap-2">
                {options.map((purity) => {
                    const isSelected = value === purity

                    return (
                        <button
                            key={purity}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => onChange(purity)}
                            className={`h-11 min-w-16 rounded-md border px-4 text-sm transition-colors ${
                                isSelected
                                    ? 'border-gold-dark bg-muted text-gold-dark'
                                    : 'border-border hover:border-gold bg-white'
                            }`}
                        >
                            {purity}
                        </button>
                    )
                })}
            </div>
        </fieldset>
    )
}
