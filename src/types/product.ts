export type GoldColor = 'yellow' | 'white' | 'rose' | 'green'

export interface ProductVariant {
    id: number
    color: GoldColor
    image: string
    price: number
    inStock: boolean
}

export interface Product {
    id: number
    name: string
    slug: string
    article: string
    category: string
    description: string
    goldPurity: number
    isNew: boolean
    variants: ProductVariant[]
}
