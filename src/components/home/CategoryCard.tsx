import { Link } from 'react-router'
import type { Category } from '@/types/category'

interface CategoryCardProps {
    category: Category
}

export function CategoryCard({ category }: CategoryCardProps) {
    return (
        <Link
            to={`/catalog/${category.slug}`}
            className="group flex flex-col items-center text-center"
        >
            <div className="aspect-[1.26] w-full overflow-hidden bg-white">
                <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
                />
            </div>

            <h3 className="font-display text-foreground group-hover:text-gold mt-4 text-base transition-colors md:text-lg">
                {category.name}
            </h3>
        </Link>
    )
}
