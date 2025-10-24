import { useState } from 'react';
import HeaderBar from '../organisms/HeaderBar';
import Footer from '../organisms/Footer';
import OverlayCart from '../organisms/OverlayCart';
import ContactArea from '../organisms/ContactArea';

export default function Contacto() {
  const [openCart, setOpenCart] = useState(false);
  const cart = [];
  const count = 0;
  const total = 0;

  function handleSubmit(form) {
    alert(`Mensaje enviado:
- Nombre: ${form.nombre}
- Correo: ${form.email}
- Asunto: ${form.asunto}
- Mensaje: ${form.mensaje}`);
  }

  return (
    <>
      <HeaderBar count={count} onToggleCart={() => setOpenCart(v => !v)} />

      <ContactArea onSubmitForm={handleSubmit} />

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
