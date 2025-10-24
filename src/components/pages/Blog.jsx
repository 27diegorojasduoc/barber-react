import { useState } from 'react';
import HeaderBar from '../organisms/HeaderBar';
import Footer from '../organisms/Footer';
import OverlayCart from '../organisms/OverlayCart';
import BlogArea from '../organisms/BlogArea';

export default function Blog() {
  const [openCart, setOpenCart] = useState(false);
  const cart = [];
  const count = 0;
  const total = 0;

  const posts = [
    {
      id: 'p1',
      image: '/imagenes/tendencia.png',
      title: 'Tendencias de cortes 2025',
      excerpt: 'Desde el fade clásico hasta estilos modernos. Lo que viene fuerte este año.',
      alt: 'Tendencias de cortes 2025',
    },
    {
      id: 'p2',
      image: '/imagenes/cuidadobarba.png',
      title: 'Rutina de cuidado de barba',
      excerpt: 'Pasos simples para mantener tu barba sana, con brillo y buen aroma.',
      alt: 'Rutina de cuidado de barba',
    },
    {
      id: 'p3',
      image: '/imagenes/PRODUCTOSRECOMENDADOS.png', 
      title: 'Productos que recomendamos',
      excerpt: 'Nuestros favoritos para peinado, hidratación y fijación de larga duración.',
      alt: 'Productos que recomendamos',
    },
    {
      id: 'p4',
      image: '/imagenes/imp.png', 
      title: 'La experiencia Imperio Barber',
      excerpt: 'Qué te espera al visitarnos: ambiente, servicio y atención al detalle.',
      alt: 'La experiencia Imperio Barber',
    },
    {
      id: 'p5',
      image: '/imagenes/visagismo.png',
      title: 'Cómo elegir tu corte ideal',
      excerpt: 'Rostro, estilo de vida y mantenimiento: guía rápida para decidir.',
      alt: 'Cómo elegir tu corte ideal',
    },
    {
      id: 'p6',
      image: '/imagenes/mullet.png',
      title: 'Un clásico que vuelve: el Mullet',
      excerpt: 'De icono ochentero a favorito del street style. Por qué funciona.',
      alt: 'Historia del Mullet',
    },
  ];

  return (
    <>
      <HeaderBar count={count} onToggleCart={() => setOpenCart((v) => !v)} />

      <main>
        <BlogArea posts={posts} />
      </main>

      <Footer />

      <OverlayCart
        open={openCart}
        items={cart}
        total={total}
        onClose={() => setOpenCart(false)}
        onCheckout={() => alert('Ir a checkout')}
        onRemove={() => {}}
      />

    </>
  );
}
