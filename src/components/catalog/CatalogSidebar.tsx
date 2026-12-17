import type { ComponentProps } from 'react'

import { CatalogCategories } from '@/components/catalog/CatalogCategories'
import { CatalogFilters } from '@/components/catalog/CatalogFilters'

type CatalogSidebarProps = ComponentProps<typeof CatalogFilters>

export function CatalogSidebar(props: CatalogSidebarProps) {
    return (
        <div className="flex flex-col gap-5 lg:gap-8">
            <CatalogCategories />

            <div className="border-border border-t pt-5 lg:pt-6">
                <CatalogFilters {...props} />
            </div>
        </div>
    )
}
