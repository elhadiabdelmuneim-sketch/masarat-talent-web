import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { SITE_URL, fullTitle } from '../pageMeta'

// Sets the browser tab title, the page description and the page's own address for search
// engines when the visitor moves between pages. The same values are written into each
// page's HTML file when the site is built (see scripts/write-pages.mjs).
export default function usePageMeta(page) {
  const { pathname } = useLocation()
  const { title, description } = page

  useEffect(() => {
    document.title = fullTitle(title)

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
