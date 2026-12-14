import { Icon } from '@/components/ui/Icon'
import type { IconName } from '@/components/ui/Icon'

interface Advantage {
    id: number
    icon: IconName
    title: string
    description: string
}

const advantages: Advantage[] = [
    {
        id: 1,
        icon: 'gem',
        title: 'Высокое качество',
        description: 'Драгоценные металлы и камни',
    },
    {
        id: 2,
        icon: 'shield',
        title: 'Гарантия',
        description: 'Контроль качества каждого изделия',
    },
    {
        id: 3,
        icon: 'truck',
        title: 'Доставка',
        description: 'Бережная доставка украшений',
    },
    {
        id: 4,
        icon: 'gift',
        title: 'Фирменная упаковка',
        description: 'Особенное оформление подарка',
    },
]

export function Advantages() {
    return (
        <section
            aria-label="Наши преимущества"
            className="border-border/50 border-t bg-white py-10 md:py-14"
        >
            <div className="page-container grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
                {advantages.map((advantage) => (
                    <div key={advantage.id} className="flex flex-col items-center px-2 text-center">
                        <Icon name={advantage.icon} size={42} className="text-gold mb-5" />

                        <h3 className="font-display text-foreground mb-2 text-lg md:text-xl">
                            {advantage.title}
                        </h3>

                        <p className="text-secondary max-w-56 text-sm leading-relaxed md:text-base">
                            {advantage.description}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    )
}
