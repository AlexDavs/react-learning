import { useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'

import { Icon } from '@/components/ui/Icon'
import { OptimizedImage } from '@/components/ui/OptimizedImage'

interface ProductGalleryProps {
    images: string[]
    productName: string
}

interface GalleryContentProps {
    images: string[]
    productName: string
}

function GalleryContent({ images, productName }: GalleryContentProps) {
    const [activeIndex, setActiveIndex] = useState(0)

    const activeImage = images[activeIndex]
    const hasMultipleImages = images.length > 1

    function showPrevious() {
        setActiveIndex((current) => (current - 1 + images.length) % images.length)
    }

    function showNext() {
        setActiveIndex((current) => (current + 1) % images.length)
    }

    return (
        <Dialog.Root>
            <div className="flex min-w-0 flex-col gap-4">
                {/* Основное изображение */}
                <div className="border-border/60 relative overflow-hidden rounded-lg border bg-white">
                    <Dialog.Trigger asChild>
                        <button
                            type="button"
                            aria-label="Увеличить фотографию"
                            className="group block w-full cursor-zoom-in"
                        >
                            <OptimizedImage
                                src={activeImage}
                                alt={productName}
                                priority
                                className="aspect-square w-full object-contain p-6 transition-transform duration-500 group-hover:scale-105 md:p-10"
                            />

                            <span className="border-border text-gold-dark absolute right-4 bottom-4 flex size-10 items-center justify-center rounded-full border bg-white/90">
                                <Icon name="search" size={20} />
                            </span>
                        </button>
                    </Dialog.Trigger>

                    {hasMultipleImages && (
                        <span className="bg-muted text-secondary absolute bottom-4 left-4 rounded-full px-3 py-1 text-xs">
                            {activeIndex + 1} / {images.length}
                        </span>
                    )}
                </div>

                {/* Миниатюры */}
                {hasMultipleImages && (
                    <div className="scrollbar-gold flex gap-3 overflow-x-auto pb-2">
                        {images.map((image, index) => (
                            <button
                                key={`${image}-${index}`}
                                type="button"
                                aria-label={`Фотография ${index + 1}`}
                                aria-pressed={activeIndex === index}
                                onClick={() => setActiveIndex(index)}
                                className={`size-20 shrink-0 overflow-hidden rounded-md border bg-white transition-colors md:size-24 ${
                                    activeIndex === index
                                        ? 'border-gold-dark ring-gold-dark ring-1'
                                        : 'border-border/60 hover:border-gold'
                                }`}
                            >
                                <OptimizedImage
                                    src={image}
                                    alt={`${productName} — фото ${index + 1}`}
                                    className="size-full object-contain p-2"
                                    loading="lazy"
                                />
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* Полноэкранный просмотр */}
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-100 bg-black/90" />

                <Dialog.Content
                    className="fixed inset-0 z-101 flex flex-col outline-none"
                    onKeyDown={(event) => {
                        if (event.key === 'ArrowLeft') {
                            event.preventDefault()
                            showPrevious()
                        }

                        if (event.key === 'ArrowRight') {
                            event.preventDefault()
                            showNext()
                        }
                    }}
                >
                    <Dialog.Title className="sr-only">{productName}</Dialog.Title>

                    <Dialog.Description className="sr-only">
                        Полноэкранный просмотр фотографий изделия
                    </Dialog.Description>

                    {/* Верхняя панель */}
                    <div className="flex items-center justify-between gap-4 p-4 text-white md:p-6">
                        <div>
                            <p className="text-sm font-medium md:text-base">{productName}</p>

                            <p className="mt-1 text-xs text-white/60">
                                {activeIndex + 1} / {images.length}
                            </p>
                        </div>

                        <Dialog.Close asChild>
                            <button
                                type="button"
                                aria-label="Закрыть галерею"
                                className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
                            >
                                <Icon name="close" size={24} />
                            </button>
                        </Dialog.Close>
                    </div>

                    {/* Изображение */}
                    <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-20">
                        <OptimizedImage
                            src={activeImage}
                            alt={productName}
                            loading="eager"
                            fallbackClassName="aspect-square w-full max-w-md"
                            className="max-h-full max-w-full rounded-lg bg-white object-contain"
                        />

                        {hasMultipleImages && (
                            <>
                                <button
                                    type="button"
                                    onClick={showPrevious}
                                    aria-label="Предыдущая фотография"
                                    className="absolute left-2 flex size-11 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/80 md:left-5"
                                >
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                        className="size-6"
                                        aria-hidden="true"
                                    >
                                        <path d="m15 18-6-6 6-6" />
                                    </svg>
                                </button>

                                <button
                                    type="button"
                                    onClick={showNext}
                                    aria-label="Следующая фотография"
                                    className="absolute right-2 flex size-11 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/80 md:right-5"
                                >
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                        className="size-6"
                                        aria-hidden="true"
                                    >
                                        <path d="m9 18 6-6-6-6" />
                                    </svg>
                                </button>
                            </>
                        )}
                    </div>

                    {/* Нижняя панель */}
                    {hasMultipleImages && (
                        <div className="flex justify-center p-4 md:p-6">
                            <div className="flex max-w-full gap-3 overflow-x-auto">
                                {images.map((image, index) => (
                                    <button
                                        key={`${image}-${index}`}
                                        type="button"
                                        aria-label={`Фотография ${index + 1}`}
                                        aria-pressed={activeIndex === index}
                                        onClick={() => setActiveIndex(index)}
                                        className={`size-16 shrink-0 overflow-hidden rounded-md border-2 bg-white md:size-20 ${
                                            activeIndex === index
                                                ? 'border-gold-light'
                                                : 'border-transparent opacity-60 hover:opacity-100'
                                        }`}
                                    >
                                        <OptimizedImage
                                            src={image}
                                            alt={`${productName} — фото ${index + 1}`}
                                            loading="eager"
                                            className="size-full object-contain p-1"
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    )
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
    const uniqueImages = [...new Set(images.filter(Boolean))]

    if (uniqueImages.length === 0) {
        return (
            <div className="border-border bg-muted flex aspect-square items-center justify-center rounded-lg border">
                <div className="text-secondary flex flex-col items-center gap-3">
                    <Icon name="gem" size={48} />

                    <p className="text-sm">Фотография отсутствует</p>
                </div>
            </div>
        )
    }

    return (
        <GalleryContent
            key={JSON.stringify(uniqueImages)}
            images={uniqueImages}
            productName={productName}
        />
    )
}
