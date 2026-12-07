// Writes one HTML file per page. It is the last step of `npm run build`.
//
// Each file carries the page's own title, description and address, and the page's full
// text. Because of these files:
//   - every page address opens directly, also on a static host that does not send
//     unknown addresses back to index.html;
//   - each page has its own link preview;
//   - search engines and AI assistants can read a page without running its script.
//
// The step before this one (`vite build --ssr`) builds a copy of the app that Node can
// run, in the .page-build folder. This script uses that copy to draw each page, and
// removes the folder when it is done.
import { readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { SITE_URL, fullTitle, oldAddresses, pageMeta } from '../src/pageMeta.js'

const projectDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const siteDir = path.join(projectDir, 'dist')
const renderDir = path.join(projectDir, '.page-build')

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Replaces exactly one tag in the page. The build stops if the tag is missing, so a
// change to index.html cannot silently break the page files.
function swapOnce(html, pattern, replacement, label) {
  const found = html.match(new RegExp(pattern.source, 'g')) || []
  if (found.length !== 1) {
    throw new Error(`Page files: expected one ${label} in index.html, found ${found.length}`)
  }
  return html.replace(pattern, () => replacement)
}

// Returns index.html with the title, description and address of one page.
//   text: the page as drawn by the app.
//   mark: the address this text belongs to, when the browser may take the text over
//         as it is (see src/main.jsx).
//   data: company facts for search engines. Only the home page carries them.
function pageHtml(template, page, { text, mark = null, data = null }) {
  const title = escapeHtml(fullTitle(page.title))
  const description = escapeHtml(page.description)
  const address = page.path === null ? null : SITE_URL + page.path

  let html = template
  html = swapOnce(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`, 'title tag')
  html = swapOnce(
    html,
    /<meta name="description" content="[^"]*" \/>/,
    `<meta name="description" content="${description}" />`,
    'description tag',
  )
  html = swapOnce(
    html,
    /<meta property="og:title" content="[^"]*" \/>/,
    `<meta property="og:title" content="${title}" />`,
    'og:title tag',
  )
  html = swapOnce(
    html,
    /<meta property="og:description" content="[^"]*" \/>/,
    `<meta property="og:description" content="${description}" />`,
    'og:description tag',
  )
  html = swapOnce(
    html,
    /<meta property="og:url" content="[^"]*" \/>/,
    address
      ? `<meta property="og:url" content="${address}" />\n    <link rel="canonical" href="${address}" />`
      : '<meta name="robots" content="noindex" />',
    'og:url tag',
  )

  if (data) {
    // Every "<" is written as its escape code, so that nothing in the facts can end
    // the script tag.
    const json = JSON.stringify(data).replace(/</g, '\\u003c')
    html = swapOnce(
      html,
      /<\/head>/,
      `  <script type="application/ld+json">${json}</script>\n  </head>`,
      'end of head',
    )
  }

  // Cloudflare can rewrite email addresses in a page as it serves it (its Email Address
  // Obfuscation setting, which is on by default). The text would then differ from what
  // the app expects to take over, and readers that do not run scripts would not see the
  // address. The two email_off comments tell Cloudflare to leave this part of the page
  // as it is. Other hosts ignore them.
  html = swapOnce(
    html,
    /<div id="root"><\/div>/,
    `<!--email_off--><div id="root"${mark ? ` data-page="${mark}"` : ''}>${text}</div><!--/email_off-->`,
    'empty root element',
  )

  return html
}

// Draws the page at this address. The build stops if the page comes out empty.
function drawn(renderPage, address, file) {
  const text = renderPage(address)
  if (!/<h1[\s>]/.test(text)) {
    throw new Error(`Page files: ${file} was drawn without a main heading`)
  }
  return text
}

try {
  if (process.env.VITE_ROUTER === 'memory') {
    // The private preview build is a single page and needs no page files.
    console.log('Preview build: no page files written.')
  } else {
    const template = await readFile(path.join(siteDir, 'index.html'), 'utf8')
    const { renderPage, structuredData } = await import(
      pathToFileURL(path.join(renderDir, 'render-pages.js')).href
    )

    const files = []
    for (const [name, page] of Object.entries(pageMeta)) {
      // An address that no page has draws the not-found page. That file answers for
      // many addresses, so it carries no mark and the browser draws the page itself.
      const text = drawn(renderPage, page.path ?? '/page-not-found', page.file)
      const data = name === 'home' ? structuredData() : null
      files.push([page.file, pageHtml(template, page, { text, mark: page.path, data })])
    }
    for (const old of oldAddresses) {
      // An old address shows the page it now stands for. It carries no mark, because
      // the browser moves the visitor on to that page's own address.
      const page = pageMeta[old.sameAs]
      const text = drawn(renderPage, page.path, old.file)
      files.push([old.file, pageHtml(template, page, { text })])
    }

    await Promise.all(files.map(([file, html]) => writeFile(path.join(siteDir, file), html)))
    console.log(`Page files written: ${files.map(([file]) => file).join(', ')}`)
  }
} finally {
  await rm(renderDir, { recursive: true, force: true })
}
