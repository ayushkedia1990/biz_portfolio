import { BRAND } from '../src/theme/colors.ts'
import site from '../src/content/site.json' with { type: 'json' }
import faq from '../src/content/faq.json' with { type: 'json' }
import type { Plugin } from 'vite'

function escapeAttribute(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
}

function safeJson(value: unknown) {
  return JSON.stringify(value).replaceAll('<', '\\u003c')
}

export function injectSeo(): Plugin {
  return {
    name: 'inject-site-seo',
    transformIndexHtml(html) {
      const description = escapeAttribute(site.seo.description)
      const title = escapeAttribute(site.seo.title)
      const siteUrl = process.env.VITE_SITE_URL?.replace(/\/+$/, '')
      const canonical = siteUrl ? `<link rel="canonical" href="${escapeAttribute(siteUrl)}" />` : ''
      const organization = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: site.company.name,
        ...(siteUrl ? { url: siteUrl } : {}),
      }
      const faqPage = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.items.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      }
      const tags = [
        `<meta name="theme-color" content="${BRAND.base}" />`,
        `<meta name="description" content="${description}" />`,
        `<meta property="og:title" content="${title}" />`,
        `<meta property="og:description" content="${description}" />`,
        `<meta property="og:image" content="/social-card.svg" />`,
        `<meta name="twitter:title" content="${title}" />`,
        `<meta name="twitter:description" content="${description}" />`,
        canonical,
        `<script type="application/ld+json">${safeJson(organization)}</script>`,
        `<script type="application/ld+json">${safeJson(faqPage)}</script>`,
      ].join('\n')
      return html
        .replace(/<title>.*?<\/title>/i, `<title>${title}</title>`)
        .replace('</head>', `${tags}\n</head>`)
    },
  }
}
