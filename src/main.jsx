import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Transcript from './components/Transcript.jsx'

const isTranscript = window.location.pathname.replace(/\/+$/, '') === '/unofficial-transcript'
if (isTranscript) document.title = 'Unofficial Transcript'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {isTranscript ? <Transcript /> : <App />}
  </StrictMode>,
)
