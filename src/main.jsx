import React from 'react'
import ReactDOM from 'react-dom/client'
// Shared styles load first, so the styles of each page and component come after them.
import './index.css'
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
