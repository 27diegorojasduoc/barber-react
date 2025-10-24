export default function ContactArea() {
  return (
    <main>
      <h1>Contacto</h1>

      <section className="contacto-grid">
        {}
        <aside className="contacto-info">
          <div className="contacto-cards" role="region" aria-label="Información de contacto">


<section className="contacto-card" aria-labelledby="ub-titulo">
  <h2 id="ub-titulo">📍 <span className="ttl">Ubicación</span></h2>

  <p><strong>Dirección:</strong> Av. Central 123, Santiago, Chile</p>

  <h3>Horarios:</h3>
  <ul>
    <li>Lunes a Viernes: 9:00 - 20:00</li>
    <li>Sábados: 9:00 - 18:00</li>
    <li>Domingos: 10:00 - 16:00</li>
  </ul>

  <div className="map-wrap" aria-label="Mapa de ubicación">
    <iframe
      title="Imperio Barber - Av. Central 123, Santiago"
      src="https://www.google.com/maps?q=Av.+Central+123,+Santiago,+Chile&output=embed"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  </div>

  <a
    className="btn btn-outline open-maps"
    href="https://www.google.com/maps/search/?api=1&query=Av.+Central+123,+Santiago,+Chile"
    target="_blank"
    rel="noreferrer"
  >
    Abrir en Google Maps
  </a>
</section>


            <section className="contacto-card" aria-labelledby="cd-titulo">
              <h2 id="cd-titulo">📞 <span className="ttl">Contacto directo</span></h2>
              <p><strong>Teléfono:</strong> <a href="tel:+56983544247">+56 9 8354 4247</a></p>
              <p><strong>WhatsApp:</strong> <a href="https://wa.me/56983544247" target="_blank" rel="noreferrer">+56 9 8354 4247</a></p>
              <p><strong>Email:</strong> <a href="mailto:contacto@imperiobarber.cl">contacto@imperiobarber.cl</a></p>
              <p><strong>Instagram:</strong> <a href="https://instagram.com/imperiobarber_cl" target="_blank" rel="noreferrer">@imperiobarber_cl</a></p>
            </section>

            <section className="contacto-card" aria-labelledby="sn-titulo">
              <h2 id="sn-titulo">✨ <span className="ttl">Sobre nosotros</span></h2>
              <p>
                Imperio Barber nació hace 3 años con la visión de crear un espacio donde el estilo,
                la técnica y el trato cercano se unen para ofrecerte la mejor experiencia en barbería.
              </p>
              <p>
                Especialistas en cortes modernos, barbas perfectas y tratamientos capilares de alta calidad.
              </p>
            </section>

          </div>
        </aside>
      </section>
    </main>
  );
}
