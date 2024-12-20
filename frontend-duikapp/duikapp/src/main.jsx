import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import Layout from './pages/layout';
import NotFound from './pages/notfound';
import Home from './pages/home/home';
import Inventaris from './pages/admin/inventaris';
import ActiviteitenWrapper from './pages/activiteiten/activiteiten';
import LeningWrapper from './pages/leningen/leningwrapper';
// import ItemsList from './pages/items/itemslist';
// import Item from './components/items/item';
import ItemsDetails from './pages/items/itemsdetail';
import AddOrEditItem from './pages/items/AddOrEditItem.jsx';
import InschrijvingsLijst from './pages/inschrijvingen/InschrijvingsLijst.jsx';
import LeningItemsDetail from './pages/leningen/leningItemsdetail.jsx';
import AddOrEditInschrijving from './pages/inschrijvingen/AddOrEditInschrijving';
import InschrijvingDetail from './pages/inschrijvingen/inschrijvingDetail.jsx';
import AddOrEditActiviteit from './pages/activiteiten/AddOrEditActiviteit.jsx';
import { AuthProvider } from './contexts/Auth.context.jsx';
import Login from './pages/Login.jsx';
import PrivateRoute from './components/PrivateRoute.jsx';
import Logout from './pages/Logout.jsx';
import LeenUit from './pages/leningen/LeenUit.jsx';
import AddOrEditLening from './pages/leningen/AddOrEditLening.jsx';
import Register from './pages/Register.jsx';

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: '/',
        element: <Navigate replace to='home' />,
      },
      {
        path: '/login',
        element: <Login />,
      },
      {
        path: '/logout',
        element: <Logout />,
      },
      {
        path: '/register',
        element: <Register />
      },
      {
        path: 'home',
        element: <Home />,
      },
      {
        path: 'activiteiten',
        // element: <PrivateRoute />,
        children: [
          {
            index: true,
            element: <ActiviteitenWrapper />
          },
          {
            path: 'add',
            element: <AddOrEditActiviteit />
          },
          {
            path: 'edit/:id',
            element: <AddOrEditActiviteit />
          }
        ]
      },
      {
        path: 'leningen',
        element: <PrivateRoute />,
        children: [
          {
            index: true,
            element: <LeningWrapper />,
          },
          {
            path: ':id',
            element: <LeningItemsDetail />,
          },
          {
            path: 'edit/:id',
            element: <AddOrEditLening/>
          },
          {
            path: 'add',
            element: <AddOrEditLening/>
          },
          {
            path: 'add/:id',
            element: <AddOrEditLening/>
          }
        ],
      },
      {
        path: 'inschrijvingen',
        element: <PrivateRoute />,
        children: [
          {
            index: true,
            element: <InschrijvingsLijst />,
          },
          // {
          //   index: true,
          //   element: <NotFound/>,
          // },
          {
            path: ':id',
            element: <InschrijvingDetail />,
          },
          {
            path: 'add',
            element: <AddOrEditInschrijving />,
          },
          {
            path: 'edit/:id',
            element: <AddOrEditInschrijving />,
          },
        ],
      },
      {
        path: 'admin/inventaris',
        element: <PrivateRoute />,
        children: [
          {
            index: true,
            element: <Inventaris />,
          },
          {
            path: ':id',
            element: <ItemsDetails />,
          },
          {
            path: 'add',
            element: <AddOrEditItem />,
          },
          {
            path: 'edit/:id',
            element: <AddOrEditItem />,
          },
        ],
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
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
);
