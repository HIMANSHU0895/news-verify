// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'
// import Layoutfull from './Layout.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//     {/* <Layout /> */}
//   </StrictMode>,
// )


import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Layout from './Layout.jsx' // Import Layout instead of App

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Layout />  {/* Render Layout as the root component */}
  </StrictMode>,
)