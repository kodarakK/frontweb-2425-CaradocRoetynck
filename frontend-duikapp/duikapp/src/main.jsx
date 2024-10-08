import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {createBrowserRouter, RouterProvider, Navigate} from 'react-router-dom';
import Layout from './pages/layout';
import NotFound from './pages/notfound';
import Home from './pages/home/home';
import Inventaris from './pages/admin/inventaris';
import ActiviteitenWrapper from './pages/activiteiten/activiteiten';
import LeningWrapper from './pages/leningen/LeningWrapper';

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: '/',
        element: <Navigate  to='home'/> 
      },
      {
        path: 'home',
        element: <Home />
      },
      {
        path: 'activiteitenWrapper',
        element: <ActiviteitenWrapper />
      },
      {
        path: 'leningen',
        element: <LeningWrapper />
      },
      {
        path: 'admin/inventaris',
        element: <Inventaris />
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
