import Button from '../atoms/Button';

export default function HomeSections() {
  return (
    <>
      <main>
        <section className="hero">
          <div />
        </section>

        <section id="bottom">
          <div><h1>Agenda con nosotros</h1></div>
          <div><Button as="a" href="/reservas.html" className="btn">Reserva tu Hora</Button></div>
        </section>
      </main>

      <section id="vision-mision">
        <div className="vision-mision-container">
          <div className="vm-item">
            <h2>Nuestra Visión</h2>
            <p>Ser la barbería de referencia en la comunidad, donde el estilo, la técnica y el trato cercano crean experiencias memorables. Buscamos inspirar confianza en cada cliente, potenciando su imagen con un enfoque moderno y auténtico.</p>
          </div>
          <div className="vm-item">
            <h2>Nuestra Misión</h2>
            <p>Ofrecer servicios de barbería de alta calidad con profesionales dedicados, productos seleccionados y un ambiente cómodo. Trabajamos cada día para combinar tradición y tendencias, entregando resultados consistentes y personalizados.</p>
          </div>
        </div>
      </section>

      <section id="informa">
        <h1>Sobre nosotros</h1>
        <p>
          Hace 3 años nació Imperio Barber en el corazón del barrio, con la idea de mucho más que solo cortar pelo:
          crear un espacio de estilo y confianza. Empezamos con unas pocas sillas y muchas ganas, y con el tiempo nos
          ganamos el respeto de la gente. Hoy seguimos firmes, marcando tendencia y manteniendo viva la esencia de la
          barbería clásica con un toque urbano.
        </p>
      </section>
    </>
  );
}
