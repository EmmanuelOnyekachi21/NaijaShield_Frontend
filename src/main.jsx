import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

/**
 * Main Entry Point
 * 
 * This file is the first JavaScript file that runs.
 * It renders our App component into the HTML.
 * 
 * Key Concepts:
 * - createRoot: React 18's new way to render apps
 * - StrictMode: Helps catch bugs during development
 * - document.getElementById('root'): Finds the div in index.html where our app will live
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
