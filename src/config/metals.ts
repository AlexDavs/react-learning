import type { MetalType } from '@/types/product'

interface MetalConfig {
    label: string
    hex: string
    purities: readonly number[]
}

export const metals: Record<MetalType, MetalConfig> = {
    gold: {
        label: 'Золото',
        hex: '#e0c075',
        purities: [375, 500, 583, 585, 750, 875, 916, 958, 999],
    },

    silver: {
        label: 'Серебро',
        hex: '#c0c0c0',
        purities: [800, 830, 875, 925, 960, 999],
    },

    platinum: {
        label: 'Платина',
        hex: '#e4e5e8',
        purities: [850, 900, 950],
    },
}
