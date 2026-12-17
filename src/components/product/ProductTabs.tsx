import * as Tabs from '@radix-ui/react-tabs'

import { ProductCharacteristics } from '@/components/product/ProductCharacteristics'

import type { Product, ProductVariant } from '@/types/product'

interface ProductTabsProps {
    product: Product
    variant: ProductVariant
    ringSize: number | null
}

const tabs = [
    {
        value: 'characteristics',
        label: 'Характеристики',
    },
    {
        value: 'description',
        label: 'Описание',
    },
    {
        value: 'delivery',
        label: 'Доставка и оплата',
    },
    {
        value: 'care',
        label: 'Уход за изделием',
    },
] as const

export function ProductTabs({ product, variant, ringSize }: ProductTabsProps) {
    return (
        <section aria-label="Информация об изделии" className="mt-8 min-w-0 md:mt-10">
            <Tabs.Root defaultValue="characteristics">
                <Tabs.List
                    aria-label="Разделы информации об изделии"
                    className="scrollbar-gold border-border flex gap-6 overflow-x-auto border-b md:gap-10"
                >
                    {tabs.map((tab) => (
                        <Tabs.Trigger
                            key={tab.value}
                            value={tab.value}
                            className="text-secondary hover:text-gold-dark focus-visible:bg-muted data-[state=active]:border-gold-dark data-[state=active]:text-gold-dark relative shrink-0 cursor-pointer border-b-2 border-transparent px-1 py-4 text-sm font-medium whitespace-nowrap transition-colors duration-200 outline-none md:text-base"
                        >
                            {tab.label}
                        </Tabs.Trigger>
                    ))}
                </Tabs.List>

                {/* Характеристики */}
                <Tabs.Content
                    value="characteristics"
                    className="focus-visible:bg-muted/30 py-6 outline-none md:py-8"
                >
                    <h2 className="mb-5 text-xl font-medium md:text-2xl">Характеристики изделия</h2>

                    <ProductCharacteristics
                        product={product}
                        variant={variant}
                        ringSize={ringSize}
                    />
                </Tabs.Content>

                {/* Описание */}
                <Tabs.Content
                    value="description"
                    className="focus-visible:bg-muted/30 py-6 outline-none md:py-8"
                >
                    <h2 className="mb-4 text-xl font-medium md:text-2xl">{product.name}</h2>

                    <p className="text-secondary leading-relaxed whitespace-pre-line">
                        {product.description}
                    </p>

                    <p className="text-secondary mt-4 leading-relaxed">
                        Изделие изготавливается индивидуально с учётом выбранных характеристик.
                    </p>
                </Tabs.Content>

                {/* Доставка и оплата */}
                <Tabs.Content
                    value="delivery"
                    className="focus-visible:bg-muted/30 py-6 outline-none md:py-8"
                >
                    <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
                        <div>
                            <h2 className="mb-4 text-xl font-medium md:text-2xl">
                                Изготовление и доставка
                            </h2>

                            <p className="text-secondary leading-relaxed">
                                Все изделия изготавливаются на заказ. Срок изготовления и условия
                                доставки согласовываются при оформлении заказа.
                            </p>
                        </div>

                        <div>
                            <h2 className="mb-4 text-xl font-medium md:text-2xl">Оплата заказа</h2>

                            <p className="text-secondary leading-relaxed">
                                Доступные способы и условия оплаты уточняются при подтверждении
                                заказа.
                            </p>
                        </div>
                    </div>
                </Tabs.Content>

                {/* Уход за изделием */}
                <Tabs.Content
                    value="care"
                    className="focus-visible:bg-muted/30 py-6 outline-none md:py-8"
                >
                    <h2 className="mb-5 text-xl font-medium md:text-2xl">Рекомендации по уходу</h2>

                    <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
                        <div>
                            <h3 className="mb-4 text-lg font-medium">Хранение и использование</h3>

                            <ul className="text-secondary marker:text-gold list-disc space-y-3 pl-5 leading-relaxed">
                                <li>Храните ювелирные изделия отдельно друг от друга.</li>

                                <li>
                                    Избегайте контакта украшений с бытовой химией и агрессивными
                                    веществами.
                                </li>

                                <li>
                                    Снимайте украшения перед занятиями спортом и выполнением
                                    физических работ.
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="mb-4 text-lg font-medium">Чистка и обслуживание</h3>

                            <ul className="text-secondary marker:text-gold list-disc space-y-3 pl-5 leading-relaxed">
                                <li>
                                    Используйте мягкую салфетку, подходящую для ухода за изделием.
                                </li>

                                <li>
                                    Учитывайте особенности ухода за конкретным металлом и вставками.
                                </li>

                                <li>
                                    При необходимости обращайтесь к ювелиру для профессиональной
                                    чистки и проверки закрепки камней.
                                </li>
                            </ul>
                        </div>
                    </div>
                </Tabs.Content>
            </Tabs.Root>
        </section>
    )
}
