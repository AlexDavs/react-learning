import { categories } from '@/data/categories'
import { CategoryCard } from '@/components/home/CategoryCard'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function Categories() {
    return (
        <section aria-label="Категории украшений" className="page-container py-8 md:py-12">
            <SectionHeading title="Категории" linkTo="/catalog" linkLabel="Весь каталог" />

            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
                {categories.map((category) => (
                    <CategoryCard key={category.id} category={category} />
                ))}
            </div>
        </section>
    )
}
