import { NavLink } from 'react-router-dom';
import { useMemo, useState } from 'react';


export default function ServicesArea({ sections = [] }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ nombre: '', email: '', servicio: '', fecha: '' });

  const totalItems = useMemo(
    () => sections.reduce((acc, s) => acc + (s.items?.length || 0), 0),
    [sections]
  );

  function openReservationModal(name, price) {
    setSelected({ name, price });
    setForm(f => ({ ...f, servicio: name }));
    setModalOpen(true);
  }

  function closeReservationModal() {
    setModalOpen(false);
    setSelected(null);
    setForm({ nombre: '', email: '', servicio: '', fecha: '' });
  }

  function onChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function onSubmit(e) {
    e.preventDefault();
    const { nombre, email, servicio, fecha } = form;
    if (!nombre || !email || !servicio || !fecha) {
      alert('Completa todos los campos');
      return;
    }
    alert(`Reserva enviada:
- Nombre: ${nombre}
- Correo: ${email}
- Servicio: ${servicio}
- Fecha: ${fecha}`);
    closeReservationModal();
  }

  return (
    <>
      <main>
        <h1>Servicios</h1>

        <section className="servicios-grid" aria-label={`Catálogo de servicios (${totalItems} opciones)`}>
          {sections.map((sec, idx) => (
            <div className="servicio-card" key={idx}>
              <img src={sec.image} alt={sec.alt} />
              <ul>
                {sec.items?.map((it) => (
                  <li key={it.name}>
                    {it.name} - ${it.price.toLocaleString('es-CL', { maximumFractionDigits: 0 })}
                    <button
                      className="btn-agregar"
                      onClick={() => openReservationModal(it.name, it.price)}
                      aria-label={`Agendar ${it.name}`}
                    >
                      +
                    </button>
                  </li>
                ))}
              </ul>
              <NavLink className="btn" to="/reservas">Reserva tu Hora</NavLink>
            </div>
          ))}
        </section>
      </main>

      <div
        id="reservation-modal"
        className={`reservation-modal ${modalOpen ? 'abierto' : ''}`}
        aria-hidden={!modalOpen}
        role="dialog"
        aria-labelledby="reservation-title"
      >
        <div className="reservation-content">
          <div className="reservation-header">
            <h2 id="reservation-title">Agenda tu hora</h2>
            <button className="close-reservation" onClick={closeReservationModal} aria-label="Cerrar">&times;</button>
          </div>

          <form id="serviceReservationForm" onSubmit={onSubmit}>
            <label htmlFor="nombre">Nombre:</label>
            <input type="text" id="nombre" name="nombre" required value={form.nombre} onChange={onChange} />

            <label htmlFor="email">Correo:</label>
            <input type="email" id="email" name="email" required value={form.email} onChange={onChange} />

            <label htmlFor="servicio">Servicio:</label>
            <input type="text" id="servicio" name="servicio" readOnly required value={form.servicio} />

            <label htmlFor="fecha">Fecha:</label>
            <input type="date" id="fecha" name="fecha" required value={form.fecha} onChange={onChange} />

            <button type="submit" className="btn">Reservar</button>
          </form>
        </div>
      </div>
    </>
  );
}
