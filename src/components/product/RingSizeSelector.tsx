import { ringSizes } from '@/config/ringSizes'

interface RingSizeSelectorProps {
    value: number | null
    onChange: (size: number) => void
}

export function RingSizeSelector({ value, onChange }: RingSizeSelectorProps) {
    return (
        <fieldset className="flex flex-col gap-3">
            <legend className="mb-3 text-base font-medium">Размер кольца</legend>

            <div className="grid grid-cols-5 gap-2 sm:grid-cols-7">
                {ringSizes.map((size) => {
                    const isSelected = value === size

                    return (
                        <button
                            key={size}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => onChange(size)}
                            className={`h-11 rounded-md border text-sm font-medium transition-colors ${
                                isSelected
                                    ? 'border-gold-dark bg-gold-dark text-white'
                                    : 'border-border text-foreground hover:border-gold hover:bg-muted bg-white'
                            }`}
                        >
                            {size.toLocaleString('ru-RU')}
                        </button>
                    )
                })}
            </div>

            <p className="text-secondary text-sm">
                {value !== null
                    ? `Выбранный размер: ${value.toLocaleString('ru-RU')}`
                    : 'Выберите размер кольца'}
            </p>
        </fieldset>
    )
}
