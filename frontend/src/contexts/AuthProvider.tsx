import { type ReactNode } from 'react';

import { useState, createContext, useContext } from 'react';

type User = {
  name: string;
  isAuthenticated: boolean;
};

interface AuthContextValue {
  user: User;
  login: (_user: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>({ name: '', isAuthenticated: false });

  const login = (user: User) => {
    setUser(user);
  };

  const logout = () => {
    setUser({ name: '', isAuthenticated: false });
  };

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

// Hook to use anywhere
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthContext');
  return context;
}
