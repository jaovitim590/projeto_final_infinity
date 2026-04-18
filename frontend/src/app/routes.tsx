import { createBrowserRouter, Navigate } from 'react-router';
import { PrivateRoute } from '../components/PrivateRoute';
import Layout from '../components/Layout';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Dashboard from '../pages/Dashboard';
import Resources from '../pages/Resources';
import Admin from '../pages/Admin';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/login" replace />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/register',
    element: <Register />,
  },
  {
    path: '/dashboard',
    element: <PrivateRoute />,
    children: [
      {
        element: <Layout />,
        children: [
          {
            index: true,
            element: <Dashboard />,
          },
        ],
      },
    ],
  },
  {
    path: '/resources',
    element: <PrivateRoute />,
    children: [
      {
        element: <Layout />,
        children: [
          {
            index: true,
            element: <Resources />,
          },
        ],
      },
    ],
  },
  {
    path: '/admin',
    element: <PrivateRoute allowedRoles={['manager', 'security_admin']} />,
    children: [
      {
        element: <Layout />,
        children: [
          {
            index: true,
            element: <Admin />,
          },
        ],
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/login" replace />,
  },
]);
