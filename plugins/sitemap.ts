import type { Plugin } from 'vite'

interface SitemapOptions {
    siteUrl: string
    indexable: boolean
    routes: string[]
}

function escapeXml(value: string): string {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;')
}

export function sitemapPlugin(options: SitemapOptions): Plugin {
    return {
        name: 'generate-sitemap',

        apply: 'build',

        generateBundle() {
            if (!options.indexable) {
                this.emitFile({
                    type: 'asset',
                    fileName: 'robots.txt',
                    source: 'User-agent: *\nDisallow: /\n',
                })

                return
            }

            if (!options.siteUrl) {
                this.error('VITE_SITE_URL is required for sitemap generation.')
            }

            const url = new URL(options.siteUrl)

            if (!['http:', 'https:'].includes(url.protocol)) {
                this.error('VITE_SITE_URL must use HTTP or HTTPS.')
            }

            const siteUrl = url.origin

            const urls = [...new Set(options.routes)]
                .map((route) => new URL(route, siteUrl).href)
                .map(
                    (url) => `    <url>
        <loc>${escapeXml(url)}</loc>
    </url>`,
                )
                .join('\n')

            const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`

            const robots = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`

            this.emitFile({
                type: 'asset',
                fileName: 'sitemap.xml',
                source: sitemap,
            })

            this.emitFile({
                type: 'asset',
                fileName: 'robots.txt',
                source: robots,
            })
        },
    }
}
