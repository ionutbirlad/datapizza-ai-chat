import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthProvider';

export default function AuthGuard() {
  const { authState } = useAuth();

  if (authState === 'loading') {
    return (
      <div>
        <p>Controllo autorizzazione…</p>
      </div>
    );
  }

  if (authState === 'notAuthenticated') {
    return <Navigate to="/" replace />;
  }

  if (authState === 'authenticated') {
    return <Outlet />;
  }

  return <Navigate to="/" replace />;
}
