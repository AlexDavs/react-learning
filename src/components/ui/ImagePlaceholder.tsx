import { Icon } from '@/components/ui/Icon'

interface ImagePlaceholderProps {
    className?: string
    alt?: string
}

export function ImagePlaceholder({ className = '', alt = '' }: ImagePlaceholderProps) {
    return (
        <div
            role={alt ? 'img' : undefined}
            aria-label={alt || undefined}
            aria-hidden={alt ? undefined : true}
            className={`bg-muted flex flex-col items-center justify-center gap-3 ${className}`}
        >
            <div className="text-gold-dark/40">
                <Icon name="gem" size={40} />
            </div>

            <span className="text-secondary text-xs">Фото недоступно</span>
        </div>
    )
}
