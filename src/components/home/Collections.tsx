import { collections } from '@/data/collections'
import { CollectionCard } from '@/components/collection/CollectionCard'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function Collections() {
    return (
        <section aria-label="Ювелирные коллекции" className="bg-muted py-8 md:py-12">
            <div className="page-container">
                <SectionHeading
                    title="Наши коллекции"
                    linkTo="/collections"
                    linkLabel="Все коллекции"
                />

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5 xl:gap-6">
                    {collections.map((collection) => (
                        <CollectionCard key={collection.id} collection={collection} />
                    ))}
                </div>
            </div>
        </section>
    )
}
