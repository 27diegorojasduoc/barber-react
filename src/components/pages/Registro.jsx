// src/components/pages/Registro.jsx
import { useState } from 'react';
import HeaderBar from '../organisms/HeaderBar';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../../services/AuthService';

export default function Registro() {
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [confirmar, setConfirmar] = useState('');
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMensaje('');

    const c = correo.trim();

    if (!c) {
      setError('El correo es obligatorio');
      return;
    }
    if (contrasena.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }
    if (contrasena !== confirmar) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    try {
      await register(c, contrasena); // 👈 se guarda en la BD vía backend
      setMensaje('Usuario registrado correctamente. Ahora puedes iniciar sesión.');

      // Tras unos segundos, lo enviamos al login
      setTimeout(() => {
        navigate('/login', { replace: true });
      }, 1500);
    } catch (err) {
      console.error(err);
      const msg =
        err.response?.data?.error ||
        err.response?.data?.message ||
        'Error al registrar usuario';
      setError(msg);
    }
  };

  return (
    <div className="login-page">
      <HeaderBar count={0} onToggleCart={() => {}} />

      <div className="login-root">
        <main className="card">
          <div className="brand">
            <div className="brand-badge">B</div>
            <div>
              <h1>Crear cuenta</h1>
              <p className="subtitle">Regístrate para usar la barbería online</p>
            </div>
          </div>

          {error && (
            <div
              className="error"
              role="alert"
              aria-live="polite"
              style={{ marginBottom: '0.75rem' }}
            >
              {error}
            </div>
          )}

          {mensaje && (
            <div
              className="success"
              role="status"
              aria-live="polite"
              style={{
                marginBottom: '0.75rem',
                padding: '0.5rem 0.75rem',
                borderRadius: '6px',
                background: '#e6ffed',
                color: '#267a3f',
              }}
            >
              {mensaje}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div>
              <label htmlFor="correo">Correo</label>
              <input
                id="correo"
                name="correo"
                type="email"
                className="input"
                placeholder="Ej: cliente@barber.cl"
                autoComplete="email"
                required
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="contrasena">Contraseña</label>
              <input
                id="contrasena"
                name="contrasena"
                type="password"
                className="input"
                placeholder="Tu contraseña"
                autoComplete="new-password"
                required
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="confirmar">Confirmar contraseña</label>
              <input
                id="confirmar"
                name="confirmar"
                type="password"
                className="input"
                placeholder="Repite la contraseña"
                autoComplete="new-password"
                required
                value={confirmar}
                onChange={(e) => setConfirmar(e.target.value)}
              />
            </div>

            <button className="btn" type="submit" style={{ marginTop: '1rem' }}>
              Registrarme
            </button>
          </form>

          <div className="divider"></div>

          <div className="footer">
            ¿Ya tienes cuenta?{' '}
            <Link className="link" to="/login">
              Inicia sesión
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}
