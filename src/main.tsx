import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { QuestionProvider } from "./context/QuestionContext"

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <QuestionProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
    </QuestionProvider>
    
  </StrictMode>,
)
