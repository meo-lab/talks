import React from 'react'
import { createRoot } from 'react-dom/client'
import '@excalidraw/excalidraw/index.css'
import './styles.css'
import App from './App.jsx'

// iPad Safari: stop page-level pinch zoom / rubber-band scrolling outside the canvas.
for (const ev of ['gesturestart', 'gesturechange', 'gestureend'])
  document.addEventListener(ev, e => e.preventDefault(), { passive: false })
document.addEventListener('touchmove', (e) => {
  if (!e.target.closest?.('.scrollable, .Island, .dropdown-menu, .popover, textarea, input')) e.preventDefault()
}, { passive: false })

createRoot(document.getElementById('root')).render(<App />)
