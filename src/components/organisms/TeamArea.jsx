export default function TeamArea({ team = [] }) {
  return (
    <main>
      <section className="team-section">
        <div className="team-header">
          <h1>Nuestros Barberos</h1>
          <p>Conoce al equipo detrás de cada corte. Profesionales con experiencia, técnica y estilo propio.</p>
        </div>

        <div className="team-grid" aria-label="Equipo de barberos">
          {team.map((b) => (
            <article className="barber-card" key={b.id}>
              <img className="barber-avatar" src={b.avatar} alt={`Barbero ${b.name}`} />
              <h3 className="barber-name">{b.name}</h3>

              <div className="barber-specialties">
                Especialidades: {b.specialties}
              </div>

              <div className="barber-tags">
                {b.tags.map((t) => (
                  <span className="barber-tag" key={t}>{t}</span>
                ))}
              </div>

              <p className="barber-bio">{b.bio}</p>

              {b.gallery?.length > 0 && (
                <div className="barber-gallery">
                  {b.gallery.map((g, i) => (
                    <img src={g.src} alt={`${g.alt} ${b.name}`} key={i} />
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
