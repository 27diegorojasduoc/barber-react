import { useEffect, useState } from 'react';
import ProductoService from '../services/ProductoService';

export default function ProductosPage() {
  const [productos, setProductos] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    ProductoService.getAll()
      .then((res) => setProductos(res.data))
      .catch((err) => {
        console.error(err);
        setError('Error cargando productos (¿token inválido o usuario no logueado?)');
      });
  }, []);

  return (
    <div>
      <h1>Productos</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <ul>
        {productos.map((p) => (
          <li key={p.id}>
            {p.nombre} - {p.precio}
          </li>
        ))}
      </ul>
    </div>
  );
}
