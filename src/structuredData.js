import { SITE_URL, pageMeta } from './pageMeta'
import { site } from './site'

// Company facts in the schema.org format. Search engines read this to learn who runs
// the site and to show the right name for it. The build writes it into the home page's
// HTML file (see scripts/write-pages.mjs). Every fact comes from site.js.
export function structuredData() {
  const organisation = `${SITE_URL}/#organisation`

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organisation,
        name: site.name,
        legalName: site.legalName,
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/apple-touch-icon.png`,
        description: pageMeta.home.description,
        email: site.email,
        address: {
          '@type': 'PostalAddress',
          addressLocality: site.locality,
          addressCountry: site.countryCode,
        },
        founder: {
          '@type': 'Person',
          name: site.founder,
          sameAs: site.founderLinkedin,
        },
        sameAs: [site.linkedin],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: site.name,
        url: `${SITE_URL}/`,
        publisher: { '@id': organisation },
      },
    ],
  }
}
