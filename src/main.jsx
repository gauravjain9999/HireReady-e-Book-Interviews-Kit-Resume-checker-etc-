import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import App from './App.jsx'

/* index.html carries default meta tags for non-JS crawlers; drop them so each
   page's <Seo> tags are the only ones in <head>. */
document.querySelectorAll('[data-seo-default]').forEach(el => el.remove())

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
