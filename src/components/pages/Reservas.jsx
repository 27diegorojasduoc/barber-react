import { useState } from 'react';
import HeaderBar from '../organisms/HeaderBar';
import Footer from '../organisms/Footer';
import OverlayCart from '../organisms/OverlayCart';

const SERVICIOS = [
  { value: '', label: 'Selecciona...' },
  { value: 'fade', label: 'Fade Clásico' },
  { value: 'mullet', label: 'Mullet' },
  { value: 'barba', label: 'Perfilado de Barba' },
];

export default function Reservas() {
 
  const [open, setOpen] = useState(false);
  const [cart] = useState([]);  

  const [form, setForm] = useState({
    nombre: '',
    email: '',
    servicio: '',
    fecha: '',
  });

  const count = 0;
  const total = 0;

  function onChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function onSubmit(e) {
    e.preventDefault();
    if (!form.nombre || !form.email || !form.servicio || !form.fecha) {
      alert('Completa todos los campos');
      return;
    }
    alert(`Reserva enviada:
- Nombre: ${form.nombre}
- Correo: ${form.email}
- Servicio: ${SERVICIOS.find(s => s.value === form.servicio)?.label ?? form.servicio}
- Fecha: ${form.fecha}`);
    setForm({ nombre:'', email:'', servicio:'', fecha:'' });
  }

  return (
    <>
      <HeaderBar count={count} onToggleCart={() => setOpen(v => !v)} />

      <main>
        <h1>Agenda tu hora</h1>

        <form id="formReserva" onSubmit={onSubmit}>
          <label htmlFor="nombre">Nombre:</label>
          <input
            type="text" id="nombre" name="nombre" required
            value={form.nombre} onChange={onChange}
          />

          <label htmlFor="email">Correo:</label>
          <input
            type="email" id="email" name="email" required
            value={form.email} onChange={onChange}
          />

          <label htmlFor="servicio">Servicio:</label>
          <select
            id="servicio" name="servicio" required
            value={form.servicio} onChange={onChange}
          >
            {SERVICIOS.map(op => (
              <option key={op.value} value={op.value}>{op.label}</option>
            ))}
          </select>

          <label htmlFor="fecha">Fecha:</label>
          <input
            type="date" id="fecha" name="fecha" required
            value={form.fecha} onChange={onChange}
          />

          <button type="submit" className="btn">Reservar</button>
        </form>
      </main>

      <Footer />

      <OverlayCart
        open={open}
        items={cart}
        total={total}
        onClose={() => setOpen(false)}
        onCheckout={() => alert('Ir a checkout')}
        onRemove={() => {}}
      />

    </>
  );
}
