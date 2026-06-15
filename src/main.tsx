import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Self-hosted variable fonts (Nunito Sans for LTR, Cairo for Arabic).
import '@fontsource-variable/nunito-sans/index.css'
import '@fontsource-variable/nunito-sans/wght-italic.css'
import '@fontsource-variable/cairo/index.css'

import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
