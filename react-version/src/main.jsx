import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'

import './styles/fonts.css'
import './styles/tokens.css'
import './styles/global.css'

// HashRouter (not BrowserRouter): routes live in the URL hash, so deep links and
// refreshes work on GitHub Pages project subpaths without any server rewrites.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>,
)
