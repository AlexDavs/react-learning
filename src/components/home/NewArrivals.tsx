import { ProductCard } from '@/components/product/ProductCard'
import { SectionHeading } from '@/components/ui/SectionHeading'

import { products } from '@/data/products'

export function NewArrivals() {
    const newProducts = products.filter((product) => product.isNew).slice(0, 4)

    return (
        <section className="page-container py-8 md:py-12">
            <SectionHeading title="Новинки" linkTo="/catalog?new=true" linkLabel="Все новинки" />

            <div className="grid grid-cols-2 gap-3 md:gap-5 xl:grid-cols-4">
                {newProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </section>
    )
}
