import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

import './ErrorProvider.css';

type GlobalError = {
  id: string;
  message: string;
};

type ErrorContextValue = {
  error: GlobalError | null;
  notifyError: (_message: string) => void;
  clearError: () => void;
};

const ErrorContext = createContext<ErrorContextValue | undefined>(undefined);

function uid() {
  return Math.random().toString(16).slice(2);
}

export function ErrorProvider({ children }: { children: ReactNode }) {
  const [error, setError] = useState<GlobalError | null>(null);

  const notifyError = useCallback((message: string) => {
    setError({ id: uid(), message });
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const value = useMemo(
    () => ({ error, notifyError, clearError }),
    [error, notifyError, clearError],
  );

  return (
    <ErrorContext.Provider value={value}>
      {children}
      {error && (
        <div className="globalError" role="alert">
          <p className="globalError__text">{error.message}</p>
          <button type="button" className="globalError__close" onClick={clearError}>
            ✕
          </button>
        </div>
      )}
    </ErrorContext.Provider>
  );
}

export function useError() {
  const ctx = useContext(ErrorContext);
  if (!ctx) throw new Error('useError must be used within ErrorProvider');
  return ctx;
}
