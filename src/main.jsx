import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import FlagProvider from './context/FlagContext.jsx'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <FlagProvider>
    <BrowserRouter>
    <App />
    </BrowserRouter>
  </FlagProvider>
)
