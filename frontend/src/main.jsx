import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'

const INSTALL_PROMPT_EVENT = 'chatapp:pwa-install-available'

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault()
  window.__chatAppDeferredPrompt = event
  window.dispatchEvent(new Event(INSTALL_PROMPT_EVENT))
})

window.addEventListener('appinstalled', () => {
  window.__chatAppDeferredPrompt = null
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
