import { Outlet } from 'react-router-dom';

import { AuthProvider } from '../../contexts/AuthProvider';
import { ErrorProvider } from '../../contexts/ErrorProvider/ErrorProvider';

import './RootLayout.css';

export default function RootLayout() {
  return (
    <div className="rootLayout">
      <ErrorProvider>
        <AuthProvider>
          <Outlet />
        </AuthProvider>
      </ErrorProvider>
    </div>
  );
}
