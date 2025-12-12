import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './components/pages/Home';
import Reservas from './components/pages/Reservas';
import Servicios from './components/pages/Servicios';
import Contacto from './components/pages/Contacto';
import Blog from './components/pages/Blog';
import Barberos from './components/pages/Barberos';
import Login from './components/pages/Login';
import Register from './components/pages/Registro';
import AdminProductPanel from './components/admin/AdminProductPanel';
import { useAuth } from './context/AuthContext';

// Solo requiere sesión
function RequireAuth({ children }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

// Requiere sesión + rol admin
function RequireAdmin({ children }) {
  const { isAuthenticated, isAdmin } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  if (!isAdmin) {
    return <Navigate to="/home" replace />;
  }
  return children;
}

export default function App() {
  const { isAuthenticated, isAdmin } = useAuth();

  return (
    <Routes>
      {/* Raíz → siempre al login */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* LOGIN:
          - Si YA estás autenticado → admin va a /admin/productos, user normal a /home
          - Si NO → muestra <Login />
      */}
      <Route
        path="/login"
        element={
          isAuthenticated ? (
            <Navigate to={isAdmin ? '/admin/productos' : '/home'} replace />
          ) : (
            <Login />
          )
        }
      />

      {/* Registro público (si quieres luego lo restringimos) */}
      <Route path="/register" element={<Register />} />

      {/* Rutas normales protegidas (solo requieren sesión) */}
      <Route
        path="/home"
        element={
          <RequireAuth>
            <Home />
          </RequireAuth>
        }
      />
      <Route
        path="/reservas"
        element={
          <RequireAuth>
            <Reservas />
          </RequireAuth>
        }
      />
      <Route
        path="/servicios"
        element={
          <RequireAuth>
            <Servicios />
          </RequireAuth>
        }
      />
      <Route
        path="/contacto"
        element={
          <RequireAuth>
            <Contacto />
          </RequireAuth>
        }
      />
      <Route
        path="/blog"
        element={
          <RequireAuth>
            <Blog />
          </RequireAuth>
        }
      />
      <Route
        path="/barberos"
        element={
          <RequireAuth>
            <Barberos />
          </RequireAuth>
        }
      />

      {/* Ruta SOLO para admin */}
      <Route
        path="/admin/productos"
        element={
          <RequireAdmin>
            <AdminProductPanel />
          </RequireAdmin>
        }
      />

      {/* Cualquier otra ruta → al login */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
