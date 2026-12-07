import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'
import './routes.css'
import './nav-fixes.css'
import './visual-upgrades.css'

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)
