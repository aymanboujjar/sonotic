import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { LanguageProvider } from './contexts/LanguageContext'
import { startAnalytics } from './analytics'
import { basename, languageOf } from './data/seo'
import './index.css'
import './styles/network.css'

startAnalytics()

const language = languageOf(window.location.pathname)

// createRoot, not hydrateRoot: the opening wave hides the swap from the prerendered HTML.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LanguageProvider language={language}>
      <BrowserRouter basename={basename(language) || '/'}>
        <App />
      </BrowserRouter>
    </LanguageProvider>
  </React.StrictMode>,
)
