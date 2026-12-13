import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App'
import Contacts from './routes/Contacts'
import Contact from './routes/Contact'
import NewContact from './routes/NewContact'
import EditContact from './routes/EditContact'
import NotFound from './routes/NotFound'
import './index.css'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Contacts /> },
      { path: 'contact/:id', element: <Contact /> },
      { path: 'new', element: <NewContact /> },
      { path: 'edit/:id', element: <EditContact /> },
      { path: '*', element: <NotFound /> }
    ]
  }
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
