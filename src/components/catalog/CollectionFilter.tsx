import { collections } from '@/data/collections'

interface CollectionFilterProps {
    selected: string[]
    onToggle: (collection: string) => void
}

export function CollectionFilter({ selected, onToggle }: CollectionFilterProps) {
    return (
        <fieldset className="border-border/60 border-b pb-6">
            <legend className="mb-4 text-lg font-medium">Коллекции</legend>

            <div className="flex flex-col gap-3">
                {collections.map((collection) => (
                    <label
                        key={collection.slug}
                        className="flex cursor-pointer items-center gap-3 text-sm"
                    >
                        <input
                            type="checkbox"
                            checked={selected.includes(collection.slug)}
                            onChange={() => onToggle(collection.slug)}
                            className="accent-gold-dark size-4 shrink-0 cursor-pointer"
                        />

                        {collection.name}
                    </label>
                ))}
            </div>
        </fieldset>
    )
}
