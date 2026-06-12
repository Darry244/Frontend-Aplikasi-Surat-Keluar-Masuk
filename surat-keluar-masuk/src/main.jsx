import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { router } from './routes/index.jsx'
import './index.css'
import App from './App.jsx'
import SuratKeluar from './pages/suratkeluar.jsx'
import AuthProvider from './contexts/AuthContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <AuthProvider> */}
      <RouterProvider router={router}></RouterProvider>
    {/* </AuthProvider> */}
  </StrictMode>
)
