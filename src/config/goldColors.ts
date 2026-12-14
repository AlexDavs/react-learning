import type { GoldColor } from '@/types/product'

interface GoldColorConfig {
    label: string
    hex: string
}

export const goldColors: Record<GoldColor, GoldColorConfig> = {
    yellow: {
        label: 'Жёлтое золото',
        hex: '#e0c075',
    },
    white: {
        label: 'Белое золото',
        hex: '#dedede',
    },
    rose: {
        label: 'Розовое золото',
        hex: '#d6a18b',
    },
    green: {
        label: 'Зелёное золото',
        hex: '#b5bd91',
    },
}
