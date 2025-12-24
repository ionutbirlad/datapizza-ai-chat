import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { useAuth } from '../../contexts/AuthProvider';
import { useError } from '../../contexts//ErrorProvider/ErrorProvider';
import { loginSchema } from '../../utils/schemas/auth.schema';
import { authApi } from '../../api/authApi';

import Loader from '../../components/Loader/Loader';

import './LoginForm.css';

export default function LoginForm() {
  const [input, setInput] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();
  const { notifyError } = useError();

  const submitHandler = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (loading) return;

    setError(null);
    setLoading(true);

    const data = { userId: input ?? '' };
    const result = loginSchema.safeParse(data);

    if (!result.success) {
      setError(result.error.issues[0].message);
      setLoading(false);
      return;
    }

    const res = await authApi.login(input);

    if (!res.ok) {
      // atteso: input non valido
      if (res.status === 422) {
        setError('user_id non valido');
      } else {
        const shouldBeGlobal = res.kind === 'network' || res.kind === 'abort' || res.status >= 500;

        if (shouldBeGlobal) notifyError(res.errorMessage);
        else setError(res.errorMessage || 'Errore di login');
      }

      setLoading(false);
      return;
    }

    login({ name: res.data.user_id, isAuthenticated: true });
    navigate('/app/chat', { replace: true });

    setLoading(false);
  };

  if (loading) return <Loader loadingText="Caricamento..." />;

  return (
    <form onSubmit={submitHandler} className="loginForm">
      <h1 className="loginForm__title">Login</h1>

      <p className="loginForm__hint">Inserisci un identificativo per accedere alle chat.</p>
      <div className="loginForm__field">
        <label htmlFor="userId" className="loginForm__label">
          User ID
        </label>

        <input
          value={input}
          onChange={(e) => {
            setInput(e.currentTarget.value);
            if (error) setError(null);
          }}
          id="userId"
          type="text"
          className="loginForm__input"
          placeholder="es. test-user"
        />
        {error && <p className="loginForm__error">{error}</p>}
      </div>

      <button type="submit" className="loginForm__submit" disabled={loading}>
        {loading ? 'Invio...' : 'Entra'}
      </button>
    </form>
  );
}
