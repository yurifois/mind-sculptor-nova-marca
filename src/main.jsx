import { createRoot } from 'react-dom/client'
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import '@fontsource/instrument-serif/400-italic.css'
import 'lenis/dist/lenis.css'
import App from './App.jsx'
import './molt.css'

createRoot(document.getElementById('root')).render(<App />)
