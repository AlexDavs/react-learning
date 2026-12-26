import { seoConfig } from '@/config/seo'

export function getAbsoluteUrl(path: string): string | undefined {
    if (/^https?:\/\//i.test(path)) {
        return path
    }

    if (!seoConfig.siteUrl) {
        return undefined
    }

    return new URL(path, seoConfig.siteUrl).href
}
