import { NavLink } from 'react-router'

import { categories } from '@/data/categories'

function getLinkClassName(isActive: boolean) {
    return [
        'block border-l-2 px-4 py-3 text-sm transition-colors',
        isActive
            ? 'border-gold bg-muted font-medium text-gold-dark'
            : 'border-transparent text-foreground hover:bg-muted hover:text-gold-dark',
    ].join(' ')
}

export function CatalogCategories() {
    return (
        <nav aria-label="Категории каталога">
            <h2 className="font-display mb-4 text-xl font-medium">Категории</h2>

            <ul className="flex flex-col gap-1">
                <li>
                    <NavLink
                        to="/catalog"
                        end
                        className={({ isActive }) => getLinkClassName(isActive)}
                    >
                        Все украшения
                    </NavLink>
                </li>

                {categories.map((category) => (
                    <li key={category.id}>
                        <NavLink
                            to={`/catalog/${category.slug}`}
                            className={({ isActive }) => getLinkClassName(isActive)}
                        >
                            {category.name}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </nav>
    )
}
