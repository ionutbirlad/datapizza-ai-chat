import './LoginForm.css';

export default function LoginForm() {
  return (
    <form className="loginForm">
      <h1 className="loginForm__title">Login</h1>

      <p className="loginForm__hint">Inserisci un identificativo per accedere alla chat.</p>

      <div className="loginForm__field">
        <label htmlFor="userId" className="loginForm__label">
          User ID
        </label>

        <input id="userId" type="text" className="loginForm__input" placeholder="es. test-user" />
      </div>

      <button type="submit" className="loginForm__submit">
        Entra
      </button>
    </form>
  );
}
