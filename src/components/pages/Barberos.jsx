import { useState } from 'react';
import HeaderBar from '../organisms/HeaderBar';
import Footer from '../organisms/Footer';
import OverlayCart from '../organisms/OverlayCart';
import TeamArea from '../organisms/TeamArea';

export default function Barberos() {
  const [openCart, setOpenCart] = useState(false);
  const cart = [];
  const count = 0;
  const total = 0;

  const team = [
    {
      id: 'alexis',
      name: 'Alexis',
      avatar: '/imagenes/alexis.png',
      specialties: 'Fade, Crop, Degradados de precisión',
      tags: ['Fade Clásico', 'Skin Fade', 'Perfilado'],
      bio: 'Perfeccionista del detalle y fan del acabado limpio. Combina estilo urbano con líneas definidas para un look moderno.',
      gallery: [
        { src: '/imagenes/disenio.png', alt: 'Corte 1' },
        { src: '/imagenes/color.png', alt: 'Corte 2' },
        { src: '/imagenes/mohicano.png', alt: 'Corte 3' },
        { src: '/imagenes/buzz.png', alt: 'Corte 4' },
      ],
    },
    {
      id: 'benjamin',
      name: 'Benjamín',
      avatar: '/imagenes/benjamin.png',
      specialties: 'Mullet, Taper, Estilos creativos',
      tags: ['Mullet', 'Taper Fade', 'Texturizado'],
      bio: 'Apasionado por los cortes con personalidad. Si buscas algo diferente que destaque, él te asesora y lo lleva a otro nivel.',
      gallery: [
        { src: '/imagenes/perfil.jpg', alt: 'Corte 1' },
        { src: '/imagenes/fadee.jpg', alt: 'Corte 2' },
        { src: '/imagenes/largoo.jpg', alt: 'Corte 3' },
        { src: '/imagenes/skin.jpg', alt: 'Corte 4' },
      ],
    },
    {
      id: 'matias',
      name: 'Matías',
      avatar: '/imagenes/matias.png',
      specialties: 'Barba, Perfilado, Toalla caliente',
      tags: ['Barba Premium', 'Afeitado Clásico', 'Toalla Caliente'],
      bio: 'Maestro en barbería tradicional con un toque moderno. Encuentra la forma perfecta de tu barba según tu rostro.',
      gallery: [
        { src: '/imagenes/barbita.png', alt: 'Barba 1' },
        { src: '/imagenes/barb2.png', alt: 'Barba 2' },
        { src: '/imagenes/barba33.png', alt: 'Barba 3' },
        { src: '/imagenes/calvo.png', alt: 'Barba 4' },
      ],
    },
  ];

  return (
    <>
      <HeaderBar count={count} onToggleCart={() => setOpenCart(v => !v)} />

      <TeamArea team={team} />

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
