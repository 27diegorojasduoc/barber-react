import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [rol, setRol] = useState(null);
  const [correo, setCorreo] = useState(null);

  // Guardar sesión SOLO en memoria (no localStorage)
  const login = ({ token, rol, correo }) => {
    setToken(token);
    setRol(rol);
    setCorreo(correo);
  };

  const logout = () => {
    setToken(null);
    setRol(null);
    setCorreo(null);
  };

  const value = {
    token,
    rol,
    correo,
    isAuthenticated: !!token,
    isAdmin: rol === 'ROLE_ADMIN',
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
