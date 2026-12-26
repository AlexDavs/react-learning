export type SeoType = 'website' | 'product' | 'article'

export interface SeoProps {
    title?: string
    description?: string
    canonical?: string
    image?: string
    imageAlt?: string
    type?: SeoType
    noIndex?: boolean
    noFollow?: boolean
}
