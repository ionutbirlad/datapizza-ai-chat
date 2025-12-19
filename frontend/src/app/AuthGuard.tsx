import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthProvider';

export default function AuthGuard() {
  const { user, authState, isCheckingAuth } = useAuth();

  if (isCheckingAuth) {
    return (
      <div>
        <p>Controllo autorizzazione…</p>
      </div>
    );
  }

  if (!user.isAuthenticated && authState === 'notAuthenticated' && !isCheckingAuth) {
    return <Navigate to="/" replace />;
  }

  if (user.isAuthenticated && authState === 'authenticated' && !isCheckingAuth) {
    return <Outlet />;
  }
}
