import { Navigate } from 'react-router-dom';

import LoginForm from '../../components/LoginForm/LoginForm';
import { useAuth } from '../../contexts/AuthProvider';

import './LoginPage.css';

export default function LoginPage() {
  const { user, authState } = useAuth();

  if (user.isAuthenticated && authState === 'authenticated') {
    return <Navigate to="/app/chat" replace />;
  }

  return (
    <section className="loginPage">
      <LoginForm />
    </section>
  );
}
