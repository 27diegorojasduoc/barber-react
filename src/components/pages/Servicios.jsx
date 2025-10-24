import { useMemo, useState } from 'react';
import HeaderBar from '../organisms/HeaderBar';
import Footer from '../organisms/Footer';
import OverlayCart from '../organisms/OverlayCart';
import ServicesArea from '../organisms/ServicesArea';

export default function Servicios() {
  const [openCart, setOpenCart] = useState(false);
  const [cart] = useState([]);
  const count = 0;
  const total = 0;

  const sections = [
    {
      image: '/imagenes/fadee.jpg', 
      alt: 'Corte Fade',
      items: [
        { name: 'Fade', price: 8000 },
        { name: 'Crop', price: 9500 },
        { name: 'Mohicano', price: 11000 },
      ],
    },
    {
      image: '/imagenes/mullet.png',
      alt: 'Corte Mullet',
      items: [
        { name: 'Mullet', price: 10000 },
        { name: 'Taper fade', price: 9500 },
        { name: 'Decoloracion', price: 50000 },
      ],
    },
    {
      image: '/imagenes/clasico.png',
      alt: 'Corte Clásico',
      items: [
        { name: 'Clasico', price: 6000 },
        { name: 'Barba', price: 4500 },
        { name: 'Burst fade', price: 15000 },
      ],
    },
    {
      image: '/imagenes/barbaa.png',
      alt: 'Barba Premium',
      items: [
        { name: 'Barba Premium', price: 7500 },
        { name: 'Afeitado Clásico', price: 6000 },
        { name: 'Perfilado + Toalla Caliente', price: 9000 },
      ],
    },
    {
      image: '/imagenes/capilar.png',
      alt: 'Tratamiento Capilar',
      items: [
        { name: 'Tratamiento Capilar', price: 12000 },
        { name: 'Keratina', price: 30000 },
        { name: 'Hidratación Profunda', price: 14000 },
      ],
    },
    {
      image: '/imagenes/cejas.png',
      alt: 'Cejas y Perfilado',
      items: [
        { name: 'Perfilado de Cejas', price: 4000 },
        { name: 'Tinte de Cejas', price: 6500 },
        { name: 'Perfilado + Tinte', price: 9500 },
      ],
    },
  ];

  return (
    <>
      <HeaderBar count={count} onToggleCart={() => setOpenCart(v => !v)} />

      <ServicesArea sections={sections} />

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
