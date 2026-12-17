import { useState } from 'react'
import * as Slider from '@radix-ui/react-slider'

interface PriceRangeFilterProps {
    min: number
    max: number
    minPrice: number | null
    maxPrice: number | null
    step?: number
    onChange: (minPrice: number | null, maxPrice: number | null) => void
}

export function PriceRangeFilter({
    min,
    max,
    minPrice,
    maxPrice,
    step = 1000,
    onChange,
}: PriceRangeFilterProps) {
    const lower = Math.max(min, Math.min(max, minPrice ?? min))

    const upper = Math.max(lower, Math.min(max, maxPrice ?? max))

    return (
        <PriceRangeControl
            key={`${min}-${max}-${lower}-${upper}`}
            min={min}
            max={max}
            lower={lower}
            upper={upper}
            step={step}
            onChange={onChange}
        />
    )
}

interface PriceRangeControlProps {
    min: number
    max: number
    lower: number
    upper: number
    step: number
    onChange: PriceRangeFilterProps['onChange']
}

function PriceRangeControl({ min, max, lower, upper, step, onChange }: PriceRangeControlProps) {
    const [range, setRange] = useState([lower, upper])

    const [from, setFrom] = useState(String(lower))
    const [to, setTo] = useState(String(upper))

    function updateRange(values: number[]) {
        setRange(values)
        setFrom(String(values[0]))
        setTo(String(values[1]))
    }

    function commitRange(values: number[]) {
        updateRange(values)

        onChange(values[0] === min ? null : values[0], values[1] === max ? null : values[1])
    }

    function commitInput() {
        const parsedFrom = from.trim() === '' ? min : Number(from)

        const parsedTo = to.trim() === '' ? max : Number(to)

        const nextFrom = Math.max(
            min,
            Math.min(max, Number.isFinite(parsedFrom) ? parsedFrom : min),
        )

        const nextTo = Math.max(nextFrom, Math.min(max, Number.isFinite(parsedTo) ? parsedTo : max))

        commitRange([nextFrom, nextTo])
    }

    const inputClassName =
        'h-11 w-full min-w-0 rounded-md border border-border bg-white px-3 text-sm outline-none transition-colors focus:border-gold'

    const thumbClassName =
        'block size-5 cursor-grab rounded-full border-2 border-gold bg-white shadow-sm outline-none transition-shadow hover:shadow-md focus-visible:ring-4 focus-visible:ring-gold/20 active:cursor-grabbing'

    return (
        <fieldset className="border-border/60 border-b pb-6">
            <legend className="mb-5 text-lg font-medium">Цена, ₽</legend>

            <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-2">
                    <span className="text-secondary text-xs">От</span>

                    <input
                        type="number"
                        min={min}
                        max={max}
                        step={1}
                        value={from}
                        onChange={(event) => setFrom(event.target.value)}
                        onBlur={commitInput}
                        onKeyDown={(event) => {
                            if (event.key === 'Enter') {
                                event.currentTarget.blur()
                            }
                        }}
                        className={inputClassName}
                    />
                </label>

                <label className="flex flex-col gap-2">
                    <span className="text-secondary text-xs">До</span>

                    <input
                        type="number"
                        min={min}
                        max={max}
                        step={1}
                        value={to}
                        onChange={(event) => setTo(event.target.value)}
                        onBlur={commitInput}
                        onKeyDown={(event) => {
                            if (event.key === 'Enter') {
                                event.currentTarget.blur()
                            }
                        }}
                        className={inputClassName}
                    />
                </label>
            </div>

            {max > min && (
                <Slider.Root
                    min={min}
                    max={max}
                    step={step}
                    value={range}
                    onValueChange={updateRange}
                    onValueCommit={commitRange}
                    className="relative mt-5 flex h-6 w-full touch-none items-center select-none"
                >
                    <Slider.Track className="bg-border/60 relative h-1 grow rounded-full">
                        <Slider.Range className="bg-gold absolute h-full rounded-full" />
                    </Slider.Track>

                    <Slider.Thumb aria-label="Минимальная цена" className={thumbClassName} />

                    <Slider.Thumb aria-label="Максимальная цена" className={thumbClassName} />
                </Slider.Root>
            )}

            <div className="text-secondary mt-2 flex justify-between text-xs">
                <span>{min.toLocaleString('ru-RU')} ₽</span>

                <span>{max.toLocaleString('ru-RU')} ₽</span>
            </div>
        </fieldset>
    )
}
