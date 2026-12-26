import { JsonLd } from '@/components/seo/JsonLd'

import { seoConfig } from '@/config/seo'

import { getAbsoluteUrl } from '@/utils/getAbsoluteUrl'

export function WebsiteSeo() {
    const url = getAbsoluteUrl('/')

    if (!url) {
        return null
    }

    const data = {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': `${url}#website`,

        name: seoConfig.siteName,

        url,

        description: seoConfig.description,

        inLanguage: seoConfig.language,

        publisher: {
            '@id': `${url}#organization`,
        },
    }

    return <JsonLd data={data} />
}
