import { type ReactNode } from 'react';

import { useState, useEffect, createContext, useContext } from 'react';

type User = {
  name: string;
  isAuthenticated: boolean;
};

type AuthState = 'loading' | 'notAuthenticated' | 'authenticated';
interface AuthContextValue {
  user: User;
  authState: AuthState;
  isCheckingAuth: boolean;
  login: (_user: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>('loading');
  const [user, setUser] = useState<User>({ name: '', isAuthenticated: false });
  const [isCheckingAuth, setIsCheckingAuth] = useState(false);

  useEffect(() => {
    let ignore = false;

    async function checkAuthentication() {
      setIsCheckingAuth(true);
      setAuthState('loading');

      try {
        const res = await fetch('/api/documents/?limit=1&offset=0', {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
        });

        if (ignore) return;

        if (!res.ok) {
          if (res.status === 401 || res.status === 403) setAuthState('notAuthenticated');
          logout();
          return;
        }

        setAuthState('authenticated');
        login({ name: 'Utente', isAuthenticated: true });
      } catch (err) {
        if (ignore) return;
        logout();
        throw new Error(`Failed to load data: ${err}`);
      } finally {
        if (!ignore) setIsCheckingAuth(false);
      }
    }

    checkAuthentication();

    return () => {
      ignore = true;
    };
  }, []);

  const login = (user: User) => {
    setUser(user);
  };

  const logout = () => {
    setUser({ name: '', isAuthenticated: false });
  };

  return (
    <AuthContext.Provider value={{ user, authState, isCheckingAuth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook to use anywhere
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthContext');
  return context;
}
