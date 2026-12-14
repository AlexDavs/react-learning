import { Link } from 'react-router'
import { Icon } from '@/components/ui/Icon'
import type { Collection } from '@/types/collection'

interface CollectionCardProps {
    collection: Collection
}

export function CollectionCard({ collection }: CollectionCardProps) {
    return (
        <Link
            to={`/collections/${collection.slug}`}
            className="group bg-dark relative isolate block aspect-[4/5] overflow-hidden text-white"
        >
            {/* Collection image */}
            <img
                src={collection.image}
                alt={collection.name}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105 motion-reduce:transition-none"
                style={{
                    objectPosition: collection.imagePosition ?? 'center',
                }}
            />

            {/* Gradient overlay */}
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-linear-to-t from-black/90 via-black/20 to-transparent"
            />

            {/* Collection content */}
            <div className="absolute inset-x-0 bottom-0 flex flex-col items-center px-5 py-8 text-center md:px-8 md:py-10">
                <p className="text-gold-light mb-3 text-xs tracking-[0.2em] uppercase">
                    {collection.subtitle}
                </p>

                <h3 className="font-display text-3xl leading-tight md:text-4xl xl:text-5xl">
                    {collection.name}
                </h3>

                <span className="bg-gold-light my-4 h-px w-12 transition-all duration-500 group-hover:w-24 motion-reduce:transition-none" />

                <p className="mb-6 text-sm leading-relaxed text-white/85 md:text-base">
                    {collection.description}
                </p>

                <span className="group-hover:border-gold-light group-hover:bg-gold-light group-hover:text-dark inline-flex items-center gap-3 rounded-full border border-white/60 px-5 py-3 text-sm transition-colors duration-300">
                    Смотреть коллекцию
                    <Icon
                        name="arrow"
                        size={18}
                        className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                    />
                </span>
            </div>
        </Link>
    )
}
