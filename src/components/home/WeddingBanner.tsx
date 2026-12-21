import { Link } from 'react-router'
import { Icon } from '@/components/ui/Icon'

export function WeddingBanner() {
    return (
        <section aria-labelledby="wedding-title" className="page-container py-8 md:py-12">
            <div className="bg-muted grid overflow-hidden md:grid-cols-2">
                {/* Content */}
                <div className="flex flex-col items-start justify-center px-6 py-10 md:px-12 xl:px-20">
                    <p className="text-gold-dark mb-4 text-xs tracking-[0.2em] uppercase">
                        Символ вашей любви
                    </p>

                    <h2
                        id="wedding-title"
                        className="font-display text-foreground mb-6 text-4xl leading-tight md:text-5xl xl:text-6xl"
                    >
                        Вместе навсегда
                    </h2>

                    <div className="bg-gold mb-6 h-px w-16" />

                    <p className="text-secondary mb-8 max-w-md text-base leading-relaxed md:text-lg">
                        Обручальные и помолвочные кольца, созданные для самых важных моментов вашей
                        жизни.
                    </p>

                    <Link
                        to="/catalog/wedding-rings"
                        className="border-gold text-gold-dark hover:bg-gold-dark inline-flex items-center gap-3 rounded-full border px-6 py-3 text-sm font-medium transition-colors duration-300 hover:text-white"
                    >
                        Выбрать кольца
                        <Icon name="arrow" size={20} />
                    </Link>
                </div>

                {/* Image */}
                <div className="group min-h-72 overflow-hidden md:min-h-96">
                    <img
                        src="/media/images/photo-15.png"
                        alt="Обручальные кольца"
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105 motion-reduce:transition-none"
                    />
                </div>
            </div>
        </section>
    )
}
