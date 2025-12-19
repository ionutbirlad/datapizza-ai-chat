import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { useAuth } from '../../contexts/AuthProvider';
import { loginSchema } from '../../utils/schemas/auth.schema';
import { type LoginResponse } from '../../types/api';

import './LoginForm.css';

export default function LoginForm() {
  const [input, setInput] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { user, login } = useAuth();

  const submitHandler = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (loading) return;
    setLoading(true);

    const data = { userId: input ?? '' };
    const result = loginSchema.safeParse(data);

    if (!result.success) {
      setError(result.error.issues[0].message);
      setLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: input }),
        credentials: 'include',
      });

      if (!res.ok) {
        if (res.status === 422) setError('user_id non valido');
        else setError('Errore di login');
        return;
      }

      const data: LoginResponse = await res.json();
      login({ name: data.user_id, isAuthenticated: true });
      navigate('/app/chat', { replace: true });
    } catch (err) {
      setError(`Failed to load data: ${err}`);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loginForm__loader">
        <div className="loginForm__loader-spinner" />
        <p>Caricamento…</p>
      </div>
    );
  }

  return (
    <form onSubmit={submitHandler} className="loginForm">
      <h1 className="loginForm__title">Login</h1>
      <h1 className="loginForm__title">{JSON.stringify(user.name)}</h1>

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
