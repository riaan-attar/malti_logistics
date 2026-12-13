import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/framer.css'
import './styles/behaviors.css'
import App from './App.jsx'

createRoot(document.getElementById('main')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
