import { useLocation } from 'react-router'

import { seoConfig } from '@/config/seo'

import type { SeoProps } from '@/types/seo'
import { getAbsoluteUrl } from '@/utils/getAbsoluteUrl'

export function Seo({
    title,
    description = seoConfig.description,
    canonical,
    image = seoConfig.defaultImage,
    imageAlt = seoConfig.siteName,
    type = 'website',
    noIndex = false,
    noFollow = false,
}: SeoProps) {
    const { pathname } = useLocation()

    const pageTitle = title ? `${title} | ${seoConfig.siteName}` : seoConfig.title

    const canonicalUrl = getAbsoluteUrl(canonical ?? pathname)

    const imageUrl = getAbsoluteUrl(image)

    const robots = [noIndex ? 'noindex' : 'index', noFollow ? 'nofollow' : 'follow'].join(', ')

    return (
        <>
            <title>{pageTitle}</title>

            <meta name="description" content={description} />

            <meta name="robots" content={robots} />

            {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

            {/* Open Graph */}

            <meta property="og:type" content={type} />

            <meta property="og:site_name" content={seoConfig.siteName} />

            <meta property="og:locale" content={seoConfig.locale} />

            <meta property="og:title" content={pageTitle} />

            <meta property="og:description" content={description} />

            {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}

            {imageUrl && (
                <>
                    <meta property="og:image" content={imageUrl} />

                    <meta property="og:image:alt" content={imageAlt} />
                </>
            )}

            {/* Twitter / X */}

            <meta name="twitter:card" content={imageUrl ? 'summary_large_image' : 'summary'} />

            <meta name="twitter:title" content={pageTitle} />

            <meta name="twitter:description" content={description} />

            {imageUrl && <meta name="twitter:image" content={imageUrl} />}
        </>
    )
}
