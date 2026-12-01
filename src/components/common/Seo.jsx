import { SITE, absoluteUrl } from '../../config/site'

/**
 * Per-page SEO. React 19 hoists <title>, <meta> and <link> into <head> automatically.
 * jsonLd: a schema.org object (or array), rendered as application/ld+json.
 */
export default function Seo({ title, description, path = '/', noindex = false, image = SITE.ogImage, type = 'website', jsonLd }) {
  const fullTitle = title.includes(SITE.name) ? title : `${title} | ${SITE.name}`
  const url = absoluteUrl(path)
  const img = image.startsWith('http') ? image : absoluteUrl(image)
  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={img} />
      <meta property="og:locale" content={SITE.locale} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={img} />
      {jsonLd && (
        <script
          type="application/ld+json"
          // JSON.stringify output is safe here; escape "<" so a "</script>" in data can't break out.
          dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': [].concat(jsonLd) }).replace(/</g, '\\u003c') }}
        />
      )}
    </>
  )
}
