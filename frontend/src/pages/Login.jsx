import { useState } from 'react';
import api from '../services/Api';
import loginBackground from '../assets/login-background-seafood-gemini.png';
import loginLogo from '../assets/logo-pacific-suppliers.jpg';

function Login({ onLogin, onBack }) {
  const [role, setRole] = useState('admin');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.post('/auth/login', { role, password });
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      onLogin(response.data.user);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'No se pudo iniciar sesion');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-screen" style={{ backgroundImage: `url(${loginBackground})` }}>
      <section className="login-shell">
        <div className="login-panel">
          <img className="login-logo" src={loginLogo} alt="Pacific Suppliers" />
          <div>
            <p className="login-kicker">Pacific Suppliers</p>
            <h1>Iniciar sesion</h1>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            <label>
              user
              <input
                type="text"
                value={role}
                onChange={(event) => setRole(event.target.value)}
                autoComplete="username"
                required
              />
            </label>

            <label>
              password
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
              />
            </label>

            {error && <p className="login-error">{error}</p>}

            <button type="submit" disabled={loading}>
              {loading ? 'Entrando...' : 'Entrar'}
            </button>

            {onBack && (
              <button type="button" className="login-secondary-button" onClick={onBack}>
                Volver
              </button>
            )}
          </form>
        </div>
      </section>
    </main>
  );
}

export default Login;
