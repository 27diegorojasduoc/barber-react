import { useMemo, useState } from 'react';
import HeaderBar from '../organisms/HeaderBar';
import { Link, useNavigate } from 'react-router-dom';
import { login as loginRequest } from '../../services/AuthService'; // 👈 ojo con la ruta
import { useAuth } from '../../context/AuthContext';

export default function Login() {
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState('');

  const navigate = useNavigate();
  const { login: saveSession } = useAuth(); // 👈 del AuthContext

  const isValid = useMemo(() => {
    return correo.trim().length >= 3 && password.length >= 6;
  }, [correo, password]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const c = correo.trim();

    if (c.length < 3) {
      setError('El correo debe tener al menos 3 caracteres.');
      return;
    }
    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    try {
      // Llamamos al backend: /api/auth/login
      const { token, rol, correo: email } = await loginRequest(c, password);

      // Guardamos la sesión en el AuthContext (memoria)
      saveSession({ token, rol, correo: email });

      // Redirigimos según el rol
      if (rol === 'ROLE_ADMIN') {
        navigate('/admin/productos', { replace: true });
      } else {
        navigate('/home', { replace: true });
      }
    } catch (err) {
      console.error(err);
      const msg =
        err.response?.data?.error ||
        err.response?.data?.message ||
        'Error al iniciar sesión';
      setError(msg);
    }
  };

  return (
    <div className="login-page">
      {/* Header dentro de login */}
      <HeaderBar count={0} onToggleCart={() => {}} />

      <div className="login-root">
        <main className="card">
          <div className="brand">
            <div className="brand-badge">B</div>
            <div>
              <h1>Iniciar sesión</h1>
              <p className="subtitle">Accede con tu usuario y contraseña</p>
            </div>
          </div>

          <div
            id="errorBox"
            className="error"
            role="alert"
            aria-live="polite"
            style={{ display: error ? 'block' : 'none' }}
          >
            {error}
          </div>

          <form id="loginForm" noValidate onSubmit={handleSubmit}>
            <div>
              <label htmlFor="correo">Correo</label>
              <input
                id="correo"
                name="correo"
                className="input"
                type="email"
                placeholder="Ej: usuario@barber.cl"
                autoComplete="username"
                required
                minLength={3}
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="password">Contraseña</label>
              <div className="password-row">
                <input
                  id="password"
                  name="password"
                  className="input"
                  type={showPwd ? 'text' : 'password'}
                  placeholder="Tu contraseña"
                  autoComplete="current-password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="toggle"
                  id="togglePwd"
                  aria-controls="password"
                  aria-pressed={showPwd}
                  onClick={() => setShowPwd((s) => !s)}
                >
                  {showPwd ? 'Ocultar' : 'Mostrar'}
                </button>
              </div>
            </div>

            <div className="actions">
              <label className="remember">
                <input
                  type="checkbox"
                  name="remember"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                Recordarme
              </label>
              <a
                className="link"
                href="#"
                onClick={(e) => e.preventDefault()}
                aria-label="Recuperar contraseña (placeholder)"
              >
                ¿Olvidaste tu contraseña?
              </a>
            </div>

            <button className="btn" type="submit" disabled={!isValid}>
              Entrar
            </button>
          </form>

          <div className="divider"></div>

          <div className="footer">
            ¿No tienes cuenta?{' '}
            <Link className="link" to="/register">
              Crear cuenta
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}
