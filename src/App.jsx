import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './components/pages/Home';
import Reservas from './components/pages/Reservas';
import Servicios from './components/pages/Servicios';
import Contacto from './components/pages/Contacto';
import Blog from './components/pages/Blog'; 
import Barberos from './components/pages/Barberos';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} />
      <Route path="/home" element={<Home />} />
      <Route path="/reservas" element={<Reservas />} />
      <Route path="/servicios" element={<Servicios />} />
      <Route path="/contacto" element={<Contacto />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/barberos" element={<Barberos />} />
    </Routes>
  );
}

