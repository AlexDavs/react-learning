import { useEffect, useRef } from 'react'
import { Icon } from '@/components/ui/Icon'

interface VideoModalProps {
    isOpen: boolean
    onClose: () => void
    src: string
}

export function VideoModal({ isOpen, onClose, src }: VideoModalProps) {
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
                    className="hover:text-gold-light"
                >
                    <Icon name="close" size={28} />
                </button>
            </div>

            {isOpen && (
                <video src={src} controls autoPlay playsInline className="max-h-[75vh] w-full" />
            )}
        </dialog>
    )
}
