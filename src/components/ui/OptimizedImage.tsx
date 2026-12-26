import { useState } from 'react'

import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder'

import type { OptimizedImageProps } from '@/types/image'

function ImageContent({
    src,
    alt,
    priority = false,
    className = '',
    fallbackClassName = '',
    loading,
    decoding,
    fetchPriority,
    onError,
    ...props
}: OptimizedImageProps) {
    const [hasError, setHasError] = useState(false)

    if (!src || hasError) {
        return <ImagePlaceholder alt={alt} className={`${className} ${fallbackClassName}`} />
    }

    return (
        <img
            {...props}
            src={src}
            alt={alt}
            loading={priority ? 'eager' : (loading ?? 'lazy')}
            decoding={decoding ?? (priority ? 'auto' : 'async')}
            fetchPriority={priority ? 'high' : (fetchPriority ?? 'auto')}
            className={className}
            onError={(event) => {
                setHasError(true)
                onError?.(event)
            }}
        />
    )
}

export function OptimizedImage(props: OptimizedImageProps) {
    return <ImageContent key={`${props.src}:${props.srcSet ?? ''}`} {...props} />
}
