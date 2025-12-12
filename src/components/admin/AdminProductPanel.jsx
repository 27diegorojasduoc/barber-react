// src/components/admin/AdminProductPanel.jsx
import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  getProductos,
  createProducto,
  updateProducto,
  deleteProducto,
} from '../../services/ProductService';

export default function AdminProductPanel() {
  const { token, correo } = useAuth();
  const [productos, setProductos] = useState([]);
  const [form, setForm] = useState({
    id: null,
    nombre: '',
    precio: '',
    descripcion: '',
    imagenUrl: '',
  });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  const isEditing = form.id !== null;

  // Cargar productos al entrar al panel
  useEffect(() => {
    cargarProductos();
  }, []);

  async function cargarProductos() {
    try {
      setLoading(true);
      const data = await getProductos();
      setProductos(data);
    } catch (err) {
      console.error(err);
      setMsg('Error al cargar productos');
    } finally {
      setLoading(false);
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleEditClick(prod) {
    setForm({
      id: prod.id,
      nombre: prod.nombre || '',
      precio: prod.precio != null ? String(prod.precio) : '',
      descripcion: prod.descripcion || '',
      imagenUrl: prod.imagenUrl || '',
    });
    setMsg('');
  }

  async function handleDeleteClick(id) {
    if (!window.confirm('¿Seguro que deseas eliminar este producto?')) return;
    try {
      setLoading(true);
      await deleteProducto(id, token);
      setMsg('Producto eliminado correctamente');
      await cargarProductos();
    } catch (err) {
      console.error(err);
      setMsg('Error al eliminar producto');
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMsg('');

    if (!form.nombre.trim() || !form.precio) {
      setMsg('Nombre y precio son obligatorios');
      return;
    }

    const body = {
      nombre: form.nombre.trim(),
      precio: parseFloat(form.precio),
      descripcion: form.descripcion.trim(),
      imagenUrl: form.imagenUrl.trim(),
    };

    try {
      setLoading(true);
      if (isEditing) {
        await updateProducto(form.id, body, token);
        setMsg('Producto actualizado correctamente');
      } else {
        await createProducto(body, token);
        setMsg('Producto creado correctamente');
      }

      // Reseteamos el formulario
      setForm({
        id: null,
        nombre: '',
        precio: '',
        descripcion: '',
        imagenUrl: '',
      });

      // Recargamos lista
      await cargarProductos();
    } catch (err) {
      console.error(err);
      setMsg('Error al guardar el producto (¿tienes rol ADMIN?)');
    } finally {
      setLoading(false);
    }
  }

  function handleCancelEdit() {
    setForm({
      id: null,
      nombre: '',
      precio: '',
      descripcion: '',
      imagenUrl: '',
    });
    setMsg('');
  }

  return (
    <div style={{ maxWidth: '960px', margin: '2rem auto', padding: '1rem' }}>
      <h1>Panel de Administración de Productos</h1>
      <p>
        Sesión: <strong>{correo}</strong>
      </p>

      {msg && (
        <div
          style={{
            margin: '1rem 0',
            padding: '0.75rem 1rem',
            borderRadius: '6px',
            background: '#f3f3f3',
          }}
        >
          {msg}
        </div>
      )}

      <section
        style={{
          marginBottom: '2rem',
          padding: '1rem',
          border: '1px solid #ddd',
          borderRadius: '8px',
        }}
      >
        <h2>{isEditing ? 'Editar producto' : 'Agregar nuevo producto'}</h2>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '0.75rem' }}>
            <label>
              Nombre:
              <input
                type="text"
                name="nombre"
                value={form.nombre}
                onChange={handleChange}
                style={{ width: '100%', padding: '0.3rem', marginTop: '0.25rem' }}
                required
              />
            </label>
          </div>

          <div style={{ marginBottom: '0.75rem' }}>
            <label>
              Precio:
              <input
                type="number"
                name="precio"
                value={form.precio}
                onChange={handleChange}
                style={{ width: '100%', padding: '0.3rem', marginTop: '0.25rem' }}
                required
                min="0"
              />
            </label>
          </div>

          <div style={{ marginBottom: '0.75rem' }}>
            <label>
              Descripción:
              <textarea
                name="descripcion"
                value={form.descripcion}
                onChange={handleChange}
                style={{ width: '100%', padding: '0.3rem', marginTop: '0.25rem' }}
                rows={3}
              />
            </label>
          </div>

          <div style={{ marginBottom: '0.75rem' }}>
            <label>
              URL de imagen:
              <input
                type="text"
                name="imagenUrl"
                value={form.imagenUrl}
                onChange={handleChange}
                style={{ width: '100%', padding: '0.3rem', marginTop: '0.25rem' }}
              />
            </label>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button type="submit" disabled={loading}>
              {isEditing ? 'Guardar cambios' : 'Crear producto'}
            </button>
            {isEditing && (
              <button type="button" onClick={handleCancelEdit}>
                Cancelar edición
              </button>
            )}
          </div>
        </form>
      </section>

      <section>
        <h2>Listado de productos</h2>
        {loading && <p>Cargando...</p>}
        {!loading && productos.length === 0 && <p>No hay productos registrados.</p>}

        <ul style={{ listStyle: 'none', padding: 0 }}>
          {productos.map((p) => (
            <li
              key={p.id}
              style={{
                border: '1px solid #ddd',
                borderRadius: '8px',
                padding: '0.75rem 1rem',
                marginBottom: '0.75rem',
                display: 'flex',
                justifyContent: 'space-between',
                gap: '1rem',
              }}
            >
              <div>
                <strong>{p.nombre}</strong> — ${p.precio}
                {p.descripcion && <p style={{ margin: '0.25rem 0' }}>{p.descripcion}</p>}
                {p.imagenUrl && (
                  <small style={{ color: '#555' }}>Imagen: {p.imagenUrl}</small>
                )}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <button type="button" onClick={() => handleEditClick(p)}>
                  Editar
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteClick(p.id)}
                  style={{ background: '#e74c3c', color: 'white' }}
                >
                  Eliminar
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
