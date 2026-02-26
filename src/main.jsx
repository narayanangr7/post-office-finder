import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import Postoffice from './postoffice/Postoffice.jsx'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <Postoffice/>
  </StrictMode>,
)
