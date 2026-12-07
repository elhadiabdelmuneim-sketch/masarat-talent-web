import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const SITE_URL = 'https://masaratalent.com'

// Sets the browser tab title, the page description and the page's own address for search engines.
export default function usePageMeta(title, description) {
  const { pathname } = useLocation()

  useEffect(() => {
    document.title = title ? `${title} | Masarat Talent` : 'Masarat Talent'

    const tag = document.querySelector('meta[name="description"]')
    if (tag && description) tag.setAttribute('content', description)

    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', SITE_URL + (pathname === '/' ? '/' : pathname.replace(/\/$/, '')))
  }, [title, description, pathname])
}
