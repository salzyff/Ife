import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App'
import { StoreProvider } from './store/StoreContext'
import './styles/base.css'
import './styles/chrome.css'
import './styles/home.css'
import './styles/catalog.css'
import './styles/checkout.css'
import './styles/studio.css'
import './styles/identity.css'
import './styles/responsive.css'

// Hash routing keeps every route working from disk (file://), from a static
// host with no rewrite rules, and from any subfolder — the demo is portable.
const Router = HashRouter

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Router>
      <StoreProvider>
        <App />
      </StoreProvider>
    </Router>
  </React.StrictMode>
)
