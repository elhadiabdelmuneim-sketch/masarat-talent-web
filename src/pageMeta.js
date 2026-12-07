// Title and description of every page, in one place.
//
// Two things read this file:
//   - each page, to set the browser tab title and description (see hooks/usePageMeta.js)
//   - the build (scripts/write-pages.mjs), which writes one HTML file per page so that
//     every page address opens directly on a static host, carries its own link preview
//     and can be read by search engines
//
// `file` is the HTML file the build writes for the page.

export const SITE_URL = 'https://masaratalent.com'
export const SITE_NAME = 'Masarat Talent'
// Follows the name in the title of the home page, which has no title of its own.
export const SITE_TAGLINE = 'AI-powered cross-border recruitment and talent mobility'

export const pageMeta = {
  home: {
    path: '/',
    file: 'index.html',
    title: '',
    description:
      'Masarat Talent is an AI-powered cross-border recruitment and talent mobility platform connecting employers with job seekers across emerging markets.',
  },
  employers: {
    path: '/employers',
    file: 'employers.html',
    title: 'For employers',
    description:
      'Request a shortlist of candidates whose skills, identity and references are checked before you see them. Free 30-day pilot for three employers.',
  },
  talent: {
    path: '/talent',
    file: 'talent.html',
    title: 'For job seekers',
    description:
      'Join the Masarat Talent pool. We check your skills and credentials once and put you forward to employers in other countries. Job seekers never pay.',
  },
  about: {
    path: '/about',
    file: 'about.html',
    title: 'About',
    description:
      'Masarat Talent was founded by Abdelmoneim Nooh after his own displacement. Masarat means pathways in Arabic.',
  },
  contact: {
    path: '/contact',
    file: 'contact.html',
    title: 'Contact',
    description:
      'Contact Masarat Talent in Kigali, Rwanda. Employers, job seekers and partner organisations can write to hello@masaratalent.com.',
  },
  privacy: {
    path: '/privacy',
    file: 'privacy.html',
    title: 'Privacy notice',
    description:
      'How Masarat Talent collects, uses, stores and shares personal data from job seekers and employers.',
  },
  // Shown for any address that does not exist. Search engines are asked not to list it.
  notFound: {
    path: null,
    file: '404.html',
    title: 'Page not found',
    description: 'This page does not exist on masaratalent.com.',
  },
}

// The old demo address still opens the site, which then moves the visitor to /talent.
export const oldAddresses = [{ file: 'demo.html', sameAs: 'talent' }]

// "For employers | Masarat Talent" on an inner page. The home page says what the
// company does: "Masarat Talent | AI-powered cross-border recruitment and talent mobility".
export function fullTitle(title) {
  return title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | ${SITE_TAGLINE}`
}
