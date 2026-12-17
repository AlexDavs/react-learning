import { stones } from '@/data/stones'

import type { StoneFilter as StoneFilterValue } from '@/types/catalog'

interface StoneFilterProps {
    selected: StoneFilterValue[]
    onToggle: (stone: StoneFilterValue) => void
}

const checkboxClassName = 'size-4 shrink-0 cursor-pointer accent-gold-dark'

export function StoneFilter({ selected, onToggle }: StoneFilterProps) {
    return (
        <fieldset className="border-border/60 border-b pb-6">
            <legend className="mb-4 text-lg font-medium">Вставки</legend>

            <div className="flex flex-col gap-3">
                <label className="flex cursor-pointer items-center gap-3 text-sm">
                    <input
                        type="checkbox"
                        checked={selected.includes('none')}
                        onChange={() => onToggle('none')}
                        className={checkboxClassName}
                    />
                    Без вставок
                </label>

                <div className="scrollbar-gold flex max-h-60 flex-col gap-3 overflow-y-auto overscroll-contain pr-2">
                    {stones.map((stone) => (
                        <label
                            key={stone.slug}
                            className="flex cursor-pointer items-center gap-3 text-sm"
                        >
                            <input
                                type="checkbox"
                                checked={selected.includes(stone.slug)}
                                onChange={() => onToggle(stone.slug)}
                                className={checkboxClassName}
                            />

                            <svg
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                className="shrink-0"
                                aria-hidden="true"
                            >
                                <path
                                    d="M5 3h14l4 7-11 12L1 10Z"
                                    fill={stone.color}
                                    stroke="#000000"
                                    strokeOpacity="0.15"
                                />

                                <path
                                    d="M1 10h22M5 3l7 19 7-19M5 3l7 7 7-7"
                                    fill="none"
                                    stroke="#ffffff"
                                    strokeOpacity="0.7"
                                />
                            </svg>

                            {stone.name}
                        </label>
                    ))}
                </div>
            </div>
        </fieldset>
    )
}
