import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import "sweetalert2/src/sweetalert2.scss";
// import App from './App.jsx'
import Enquiry from './Enquiry/enquiry.jsx' 


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Enquiry />
  </StrictMode>,
)
