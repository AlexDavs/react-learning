import { JsonLd } from '@/components/seo/JsonLd'

import { seoConfig } from '@/config/seo'

import { getAbsoluteUrl } from '@/utils/getAbsoluteUrl'

export function OrganizationSeo() {
    const url = getAbsoluteUrl('/')

    if (!url) {
        return null
    }

    const data = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': `${url}#organization`,

        name: seoConfig.siteName,

        url,

        description: seoConfig.description,
    }

    return <JsonLd data={data} />
}
