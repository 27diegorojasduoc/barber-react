// src/components/pages/AdminProductos.jsx
import HeaderBar from '../organisms/HeaderBar';
import Footer from '../organisms/Footer';
import AdminProductPanel from '../admin/AdminProductPanel';

export default function AdminProductos() {
  // Si quieres mostrar el carrito aquí también, podrías copiar la lógica de Servicios,
  // pero como dijiste que quieres SOLO el panel, lo dejamos minimal.

  const count = 0; // si tu HeaderBar lo necesita

  return (
    <>
      <HeaderBar count={count} onToggleCart={() => {}} />

      <main
        style={{
          minHeight: '70vh',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
          paddingTop: '3rem',
          paddingBottom: '3rem',
        }}
      >
        <AdminProductPanel />
      </main>

      <Footer />
    </>
  );
}
