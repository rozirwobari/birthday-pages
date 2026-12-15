import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './App.css'
import { RootApplication } from './App'

const appRootElement = document.getElementById('root')

if (appRootElement) {
  createRoot(appRootElement).render(
    <StrictMode>
      <RootApplication />
    </StrictMode>,
  )
}
