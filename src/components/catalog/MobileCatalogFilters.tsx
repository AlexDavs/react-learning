import { useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'

import { CatalogSidebar } from '@/components/catalog/CatalogSidebar'
import { Icon } from '@/components/ui/Icon'

import type { ComponentProps } from 'react'

type MobileCatalogFiltersProps = ComponentProps<typeof CatalogSidebar> & {
    total: number
}

export function MobileCatalogFilters({ total, ...sidebarProps }: MobileCatalogFiltersProps) {
    const [isOpen, setIsOpen] = useState(false)

    const { filters } = sidebarProps

    const activeCount =
        Number(Boolean(filters.search.trim())) +
        Number(filters.metals.length > 0) +
        Number(filters.purities.length > 0) +
        Number(filters.stones.length > 0) +
        Number(filters.collections.length > 0) +
        Number(filters.minPrice !== null || filters.maxPrice !== null) +
        Number(filters.isNew)

    return (
        <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
            <Dialog.Trigger asChild>
                <button
                    type="button"
                    className="border-gold text-gold-dark hover:bg-muted flex h-11 w-full items-center justify-center gap-2 rounded-md border text-sm font-medium transition-colors"
                >
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        aria-hidden="true"
                    >
                        <path d="M4 7h16M4 12h16M4 17h16" />
                        <path d="M8 4v6M16 9v6M10 14v6" />
                    </svg>
                    Фильтры
                    {activeCount > 0 && (
                        <span className="bg-gold-dark flex size-5 items-center justify-center rounded-full text-xs text-white">
                            {activeCount}
                        </span>
                    )}
                </button>
            </Dialog.Trigger>

            <Dialog.Portal>
                <Dialog.Overlay className="data-[state=open]:animate-drawer-overlay fixed inset-0 z-[100] bg-black/50 motion-reduce:animate-none" />

                <Dialog.Content className="data-[state=open]:animate-drawer-in fixed inset-y-0 left-0 z-[101] flex h-dvh w-[90%] max-w-sm flex-col bg-white shadow-2xl outline-none motion-reduce:animate-none">
                    {/* Заголовок */}
                    <div className="border-border flex shrink-0 items-center justify-between border-b px-5 py-4">
                        <Dialog.Title className="text-xl font-medium">Фильтры</Dialog.Title>

                        <Dialog.Close asChild>
                            <button
                                type="button"
                                aria-label="Закрыть фильтры"
                                className="text-foreground hover:bg-muted flex size-10 items-center justify-center rounded-full transition-colors"
                            >
                                <Icon name="close" size={24} />
                            </button>
                        </Dialog.Close>
                    </div>

                    <Dialog.Description className="sr-only">
                        Выберите параметры ювелирных изделий.
                    </Dialog.Description>

                    {/* Прокручиваемая область */}
                    <div className="scrollbar-gold min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4">
                        <CatalogSidebar {...sidebarProps} />
                    </div>

                    {/* Нижняя панель */}
                    <div className="border-border shrink-0 border-t bg-white p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
                        <Dialog.Close asChild>
                            <button
                                type="button"
                                className="bg-gold-dark hover:bg-gold flex h-12 w-full items-center justify-center rounded-full px-4 text-sm font-medium text-white transition-colors"
                            >
                                Показать изделия ({total})
                            </button>
                        </Dialog.Close>
                    </div>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    )
}
