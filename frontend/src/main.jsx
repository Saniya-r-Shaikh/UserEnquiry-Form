import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import "sweetalert2/src/sweetalert2.scss";
// import App from './App.jsx'
import Enquiry from './Enquiry/Enquiry.jsx' 


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className="bg-white text-black min-h-screen">
    <Enquiry />
    </div>
  </StrictMode>,
)
