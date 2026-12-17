export type StoneType =
    | 'diamond'
    | 'emerald'
    | 'ruby'
    | 'sapphire'
    | 'topaz'
    | 'amethyst'
    | 'garnet'
    | 'pearl'
    | 'cubic-zirconia'
    | 'aquamarine'
    | 'tourmaline'
    | 'quartz'

export interface Stone {
    slug: StoneType
    name: string
    color: string
}
