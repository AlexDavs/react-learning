import { useEffect, useRef, useState } from 'react'

import { Icon } from '@/components/ui/Icon'

interface VideoModalProps {
    isOpen: boolean
    onClose: () => void
    src: string
    poster?: string
}
interface VideoPlayerProps {
    src: string
    poster?: string
}

function VideoPlayer({ src, poster }: VideoPlayerProps) {
    const [hasError, setHasError] = useState(false)

    if (!src || hasError) {
        return (
            <div
                role="alert"
                className="flex aspect-video flex-col items-center justify-center gap-4 rounded-lg bg-white/5 p-6 text-center"
            >
                <div className="text-gold-light">
                    <Icon name="play" size={48} />
                </div>

                <p className="text-lg font-medium">Видео недоступно</p>

                <p className="text-sm text-white/60">
                    Не удалось загрузить видео. Попробуйте открыть его позже.
                </p>

                {src && (
                    <button
                        type="button"
                        onClick={() => setHasError(false)}
                        className="border-gold-light text-gold-light cursor-pointer rounded-full border px-6 py-3 text-sm transition-colors hover:bg-white/10"
                    >
                        Повторить загрузку
                    </button>
                )}
            </div>
        )
    }

    return (
        <video
            src={src}
            poster={poster}
            controls
            autoPlay
            playsInline
            preload="none"
            onError={() => setHasError(true)}
            className="max-h-[75vh] w-full rounded-md bg-black object-contain"
        />
    )
}
export function VideoModal({ isOpen, onClose, src, poster }: VideoModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null)

    useEffect(() => {
        const dialog = dialogRef.current

        if (!dialog) {
            return
        }

        if (isOpen && !dialog.open) {
            dialog.showModal()
        } else if (!isOpen && dialog.open) {
            dialog.close()
        }
    }, [isOpen])

    return (
        <dialog
            ref={dialogRef}
            onClose={onClose}
            aria-label="Видео ювелирной коллекции"
            className="bg-dark fixed inset-0 m-auto w-[94%] max-w-5xl rounded-lg p-4 text-white backdrop:bg-black/80"
        >
            <div className="mb-4 flex justify-end">
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Закрыть видео"
                    className="hover:text-gold-light flex size-10 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-white/10"
                >
                    <Icon name="close" size={28} />
                </button>
            </div>

            {isOpen && <VideoPlayer key={src} src={src} poster={poster} />}
        </dialog>
    )
}
