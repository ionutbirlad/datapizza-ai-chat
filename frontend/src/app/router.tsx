import { createBrowserRouter, Navigate } from 'react-router-dom';
import AuthGuard from './AuthGuard';
import RootLayout from '../layouts/RootLayout/RootLayout';
import GuestLayout from '../layouts/GuestLayout/GuestLayout';
import AppLayout from '../layouts/AppLayout/AppLayout';

import LoginPage from '../pages/LoginPage/LoginPage';
import ChatPage from '../pages/ChatPage/ChatPage';

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        element: <GuestLayout />,
        children: [{ path: '/', element: <LoginPage /> }],
      },
      {
        path: '/app',
        element: <AuthGuard />,
        children: [
          {
            element: <AppLayout />,
            children: [{ path: 'chat', element: <ChatPage /> }],
          },
        ],
      },
      {
        path: '*',
        element: <Navigate to="/" replace />,
      },
    ],
  },
]);
