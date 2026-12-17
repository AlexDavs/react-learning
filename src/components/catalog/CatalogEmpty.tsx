import { Icon } from '@/components/ui/Icon'

interface CatalogEmptyProps {
    title?: string
    description?: string
    onReset?: () => void
}

export function CatalogEmpty({
    title = 'Украшения не найдены',
    description = 'Попробуйте изменить параметры поиска.',
    onReset,
}: CatalogEmptyProps) {
    return (
        <div className="flex min-h-96 flex-col items-center justify-center gap-5 px-6 text-center">
            <Icon name="search" size={56} className="text-gold" />

            <h2 className="font-display text-foreground text-2xl">{title}</h2>

            <p className="text-secondary max-w-md text-sm">{description}</p>

            {onReset && (
                <button
                    type="button"
                    onClick={onReset}
                    className="border-gold text-gold-dark hover:bg-gold-dark rounded-full border px-6 py-3 text-sm transition-colors hover:text-white"
                >
                    Сбросить фильтры
                </button>
            )}
        </div>
    )
}
