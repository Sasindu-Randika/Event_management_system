import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import AdminEvents from './pages/AdminEvents'
import AdminAddEvent from './pages/AdminAddEvent.tsx'
import  ManageCatogory from './pages/ManageCatogory.tsx'

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import AdminAddCatogory from './pages/AdminAddCatogory.tsx'
import  AdminEditCatogory from './pages/AdminEditCatogory.tsx'
import ViewStudent from './pages/ViewStudent.tsx'


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },  
  {
    path: "/events",
    element: <AdminEvents/>,
  },
  {
    path: "/admin/events/add",
    element: <AdminAddEvent />,
  },
  {
    path: "/catogory",
    element: <ManageCatogory/>,
  },
  {
    path: "/admin/catogory/add",
    element: <AdminAddCatogory/>,
  },
  {
    path: "/admin/catogory/edit/:id",
    element: <AdminEditCatogory/>,
  },
   {
    path: "/viewstudents",
    element: <ViewStudent/>,
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
