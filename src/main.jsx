import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter } from 'react-router-dom'
// Shared styles load first, so the styles of each page and component come after them.
import './index.css'
import App from './App.jsx'

// The live site uses normal web addresses. The private preview keeps its place in memory.
const inMemory = import.meta.env.VITE_ROUTER === 'memory'
const Router = inMemory ? MemoryRouter : BrowserRouter

const app = (
  <React.StrictMode>
    <Router>
      <App />
    </Router>
  </React.StrictMode>
)

// The build writes each page's text into its HTML file and marks the file with the
// page's address (see scripts/write-pages.mjs). When the file that arrived is the page
// being opened, React takes over the text that is already there. In every other case,
// such as during development or when a host answers with a different file, React draws
// the page itself.
const root = document.getElementById('root')
const address = window.location.pathname.replace(/\/+$/, '') || '/'

if (!inMemory && root.dataset.page === address) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
