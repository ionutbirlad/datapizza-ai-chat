import { Outlet } from 'react-router-dom';

import { AuthProvider } from '../../contexts/AuthProvider';

import './RootLayout.css';

export default function RootLayout() {
  return (
    <div className="rootLayout">
      <AuthProvider>
        <Outlet />
      </AuthProvider>
    </div>
  );
}
