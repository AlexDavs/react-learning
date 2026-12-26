import { Link, useRouteError } from 'react-router'

import { Seo } from '@/components/seo/Seo'
import { Icon } from '@/components/ui/Icon'

import { NotFoundPage } from '@/pages/errors/NotFoundPage'

import { getRouteError } from '@/utils/getRouteError'

export function ErrorPage() {
    const error = useRouteError()

    const { status, title, description } = getRouteError(error)

    const errorMessage = error instanceof Error ? error.message : null

    function handleReload() {
        window.location.reload()
    }

    if (status === 404) {
        return <NotFoundPage />
    }

    return (
        <section className="page-container flex min-h-[65vh] items-center justify-center py-16 md:py-24">
            <Seo title={title} description={description} noIndex />

            <div className="flex w-full max-w-xl flex-col items-center text-center">
                <div className="bg-muted text-gold-dark mb-6 flex size-20 items-center justify-center rounded-full">
                    <Icon name="gem" size={36} />
                </div>

                <span
                    aria-hidden="true"
                    className="text-gold-dark text-8xl leading-none font-light tracking-tight md:text-[140px]"
                >
                    {status}
                </span>

                <div className="bg-gold-light my-6 h-px w-20" />

                <h1 className="text-3xl font-medium md:text-4xl">{title}</h1>

                <p className="text-secondary mt-4 max-w-md text-sm leading-relaxed md:text-base">
                    {description}
                </p>

                <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
                    <button
                        type="button"
                        onClick={handleReload}
                        className="bg-gold-dark hover:bg-dark-light inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full px-8 text-sm font-medium text-white transition-colors"
                    >
                        Обновить страницу
                    </button>

                    <Link
                        to="/"
                        className="border-gold-dark text-gold-dark hover:bg-muted inline-flex min-h-12 items-center justify-center rounded-full border px-8 text-sm font-medium transition-colors"
                    >
                        На главную
                    </Link>
                </div>

                {import.meta.env.DEV && errorMessage && (
                    <details className="border-border bg-muted mt-10 w-full rounded-lg border p-4 text-left">
                        <summary className="text-secondary cursor-pointer text-sm font-medium">
                            Информация для разработчика
                        </summary>

                        <pre className="text-danger mt-4 overflow-x-auto text-xs wrap-break-word whitespace-pre-wrap">
                            {errorMessage}
                        </pre>
                    </details>
                )}
            </div>
        </section>
    )
}
