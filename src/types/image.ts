import type { ComponentPropsWithoutRef } from 'react'

export interface OptimizedImageProps extends Omit<ComponentPropsWithoutRef<'img'>, 'src' | 'alt'> {
    src: string
    alt: string
    priority?: boolean
    fallbackClassName?: string
}
