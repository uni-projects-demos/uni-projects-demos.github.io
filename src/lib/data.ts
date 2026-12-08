import type { SeoText } from '#lib/seo.ts'
import type { Profile } from '#lib/types.ts'

export function galleryJsonLD(
  canonicalUrl: string,
  name: string,
  profile: Profile,
  seo: SeoText,
  locales: readonly string[],
): string {
  const personId = `${canonicalUrl}#person`
  const websiteId = `${canonicalUrl}#website`
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': personId,
        name,
        description: seo.description,
        url: canonicalUrl,
        ...(profile.avatarUrl ? { image: profile.avatarUrl } : {}),
        ...(profile.login ? { sameAs: [profile.profileUrl] } : {}),
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: canonicalUrl,
        name: seo.title,
        description: seo.description,
        publisher: { '@id': personId },
        inLanguage: locales.map((code) => (code === 'ns' ? 'nso' : code)),
      },
      {
        '@type': 'CollectionPage',
        '@id': `${canonicalUrl}#gallery`,
        url: canonicalUrl,
        name: seo.title,
        description: seo.description,
        isPartOf: { '@id': websiteId },
        author: { '@id': personId },
      },
    ],
  }
  const json = JSON.stringify(graph).replaceAll('<', '\\u003c')
  return `<script type="application/ld+json">${json}</script>`
}
