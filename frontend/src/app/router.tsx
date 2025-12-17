import { createBrowserRouter, Navigate } from 'react-router-dom';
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
        children: [
          { path: '/', element: <LoginPage /> }, // login
        ],
      },
      {
        path: '/app',
        element: <AppLayout />,
        children: [
          { path: 'chat', element: <ChatPage /> }, // /app/chat
          // più avanti: /app/chat/:chatId
        ],
      },
      {
        path: '*',
        element: <Navigate to="/" replace />,
      },
    ],
  },
]);
