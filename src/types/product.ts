import type { StoneType } from '@/types/stone'

export type MetalType = 'gold' | 'silver' | 'platinum'

export type GoldColor = 'yellow' | 'white' | 'rose' | 'green'

interface BaseProductVariant {
    id: number
    purity: number
    image: string
    images?: string[]
    price: number
}

export type ProductVariant = BaseProductVariant &
    (
        | {
              metal: 'gold'
              color: GoldColor
          }
        | {
              metal: 'silver' | 'platinum'
              color: null
          }
    )

export interface Product {
    id: number
    name: string
    slug: string
    article: string
    category: string
    description: string
    isNew: boolean
    stones: StoneType[]
    collections: string[]
    variants: ProductVariant[]
}
