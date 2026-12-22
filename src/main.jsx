import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App'
import LanguageProvider from './context/LanguageProvider'
import './index.css'
import './styles/japan-research.css'
import './styles/japan-technology.css'
import './styles/national-data.css'
import './styles/country-topics.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </BrowserRouter>
  </StrictMode>,
)
