import { type ReactNode, useState, useEffect, createContext, useContext } from 'react';

import { documentsApi } from '../api/documentsApi';
import { useError } from './ErrorProvider/ErrorProvider';

type User = {
  name: string;
  isAuthenticated: boolean;
};

type AuthState = 'loading' | 'notAuthenticated' | 'authenticated';

interface AuthContextValue {
  user: User;
  authState: AuthState;
  login: (_user: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>('loading');
  const [user, setUser] = useState<User>({ name: '', isAuthenticated: false });

  const { notifyError } = useError();

  const login = (user: User) => {
    setUser(user);
    setAuthState('authenticated');
  };

  const logout = () => {
    setUser({ name: '', isAuthenticated: false });
    setAuthState('notAuthenticated');
  };

  useEffect(() => {
    let ignore = false;

    const checkAuthentication = async () => {
      setAuthState('loading');

      const res = await documentsApi.pingAuth();

      if (ignore) return;

      if (!res.ok) {
        // 🔐 caso normale: non autenticato
        if (res.status === 401 || res.status === 403) {
          logout();
          return;
        }

        // 🌐 errore serio → globale
        notifyError(res.errorMessage || 'Errore durante il controllo autenticazione');
        logout();
        return;
      }

      // ✅ autenticato
      login({ name: 'Utente', isAuthenticated: true });
    };

    checkAuthentication();

    return () => {
      ignore = true;
    };
  }, [notifyError]);

  return (
    <AuthContext.Provider value={{ user, authState, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthContext');
  return context;
}
