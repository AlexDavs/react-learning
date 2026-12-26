import { JsonLd } from '@/components/seo/JsonLd'

import { getAbsoluteUrl } from '@/utils/getAbsoluteUrl'

interface BreadcrumbSeoItem {
    label: string
    path: string
}

interface BreadcrumbSeoProps {
    items: BreadcrumbSeoItem[]
}

export function BreadcrumbSeo({ items }: BreadcrumbSeoProps) {
    if (items.length === 0) {
        return null
    }

    const breadcrumbs = [
        {
            label: 'Главная',
            path: '/',
        },
        ...items,
    ]

    const itemListElement = breadcrumbs.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.label,
        item: getAbsoluteUrl(item.path),
    }))

    if (itemListElement.some((item) => !item.item)) {
        return null
    }

    const data = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',

        itemListElement,
    }

    return <JsonLd data={data} />
}
