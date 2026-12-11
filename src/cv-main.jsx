import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import CV from './pages/cv'

// Shared entry for cv.html, cv-vi.html, cv-detailed.html, and cv-detailed-vi.html.
const lang = document.documentElement.lang === 'vi' ? 'vi' : 'en'
const variant = document.documentElement.dataset.variant === 'detailed' ? 'detailed' : 'ats'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CV lang={lang} variant={variant} />
  </StrictMode>
)
