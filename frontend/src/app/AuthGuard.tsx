import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthProvider';

import Loader from '../components/Loader/Loader';

export default function AuthGuard() {
  const { authState } = useAuth();

  if (authState === 'loading') {
    return <Loader loadingText="Controllo autorizzazione…" />;
  }

  if (authState === 'notAuthenticated') {
    return <Navigate to="/" replace />;
  }

  if (authState === 'authenticated') {
    return <Outlet />;
  }

  return <Navigate to="/" replace />;
}
