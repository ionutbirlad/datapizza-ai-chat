import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthProvider';

export default function AuthGuard() {
  const { user } = useAuth();

  if (!user.isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
