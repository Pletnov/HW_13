import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import 'bulma/css/bulma.min.css'
import './App.css'
import { router } from './router.jsx'
import { BooksProvider } from './context/BooksProvider.jsx'
import { ThemeProvider } from './context/ThemeProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <BooksProvider>
        <RouterProvider router={router} />
      </BooksProvider>
    </ThemeProvider>
  </StrictMode>,
)
