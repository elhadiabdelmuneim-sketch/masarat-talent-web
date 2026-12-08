// Used only while the site is built. It never runs in the browser.
//
// The build draws each page once here, so that the page's text can be written into its
// HTML file (see scripts/write-pages.mjs).
import React from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App.jsx'

export { structuredData } from './structuredData'

// Returns the HTML of the page at this address, as the browser would draw it.
export function renderPage(address) {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={address}>
        <App />
      </StaticRouter>
    </React.StrictMode>,
  )
}
