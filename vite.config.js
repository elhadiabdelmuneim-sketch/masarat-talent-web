import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { SITE_URL, fullTitle, oldAddresses, pageMeta } from './src/pageMeta.js'

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Replaces exactly one tag in the page. The build stops if the tag is missing, so a
// change to index.html cannot silently break the page files.
function swapOnce(html, pattern, replacement, label) {
  const found = html.match(new RegExp(pattern.source, 'g')) || []
  if (found.length !== 1) {
    throw new Error(`Page files: expected one ${label} tag in index.html, found ${found.length}`)
  }
  return html.replace(pattern, () => replacement)
}

// Returns index.html with the title, description and address of one page.
function pageHtml(template, page) {
  const title = escapeHtml(fullTitle(page.title))
  const description = escapeHtml(page.description)
  const address = page.path === null ? null : SITE_URL + page.path

  let html = template
  html = swapOnce(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`, 'title')
  html = swapOnce(
    html,
    /<meta name="description" content="[^"]*" \/>/,
    `<meta name="description" content="${description}" />`,
    'description',
  )
  html = swapOnce(
    html,
    /<meta property="og:title" content="[^"]*" \/>/,
    `<meta property="og:title" content="${title}" />`,
    'og:title',
  )
  html = swapOnce(
    html,
    /<meta property="og:description" content="[^"]*" \/>/,
    `<meta property="og:description" content="${description}" />`,
    'og:description',
  )
  html = swapOnce(
    html,
    /<meta property="og:url" content="[^"]*" \/>/,
    address
      ? `<meta property="og:url" content="${address}" />\n    <link rel="canonical" href="${address}" />`
      : '<meta name="robots" content="noindex" />',
    'og:url',
  )
  return html
}

// After the build, writes one HTML file per page (employers.html, talent.html and so on)
// plus 404.html. Each file is the same app with that page's own title and description.
// With these files every page address opens directly, also on a static host that does
// not send unknown addresses back to index.html, and each page gets its own link preview.
function pageFiles() {
  let outDir = ''
  return {
    name: 'masarat-page-files',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    async closeBundle() {
      // The private preview build is a single page and needs no page files.
      if (process.env.VITE_ROUTER === 'memory') return

      let template
      try {
        template = await readFile(path.join(outDir, 'index.html'), 'utf8')
      } catch {
        return // The build failed before index.html was written.
      }

      const files = Object.values(pageMeta).map((page) => [page.file, pageHtml(template, page)])
      for (const old of oldAddresses) {
        files.push([old.file, pageHtml(template, pageMeta[old.sameAs])])
      }
      await Promise.all(files.map(([file, html]) => writeFile(path.join(outDir, file), html)))
    },
  }
}

// VITE_BASE is only set for preview builds that are served from a sub-path.
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react(), pageFiles()],
})
