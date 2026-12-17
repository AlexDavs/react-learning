import { Link } from 'react-router'

export interface BreadcrumbItem {
    label: string
    path?: string
}

interface BreadcrumbsProps {
    items: BreadcrumbItem[]
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
    const breadcrumbs: BreadcrumbItem[] = [
        {
            label: 'Главная',
            path: '/',
        },
        ...items,
    ]

    return (
        <nav aria-label="Хлебные крошки">
            <ol className="text-secondary flex flex-wrap items-center gap-2 text-sm">
                {breadcrumbs.map((item, index) => {
                    const isLast = index === breadcrumbs.length - 1

                    return (
                        <li key={index} className="flex items-center gap-2">
                            {index > 0 && (
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={1.5}
                                    aria-hidden="true"
                                    className="size-3"
                                >
                                    <path d="m9 18 6-6-6-6" />
                                </svg>
                            )}

                            {item.path && !isLast ? (
                                <Link
                                    to={item.path}
                                    className="hover:text-gold-dark transition-colors"
                                >
                                    {item.label}
                                </Link>
                            ) : (
                                <span
                                    aria-current={isLast ? 'page' : undefined}
                                    className="text-foreground"
                                >
                                    {item.label}
                                </span>
                            )}
                        </li>
                    )
                })}
            </ol>
        </nav>
    )
}
