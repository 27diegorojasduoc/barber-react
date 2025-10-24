export default function BlogArea({ posts = [] }) {
  return (
    <>
      <section id="blog-hero">
        <h1>Blog</h1>
        <p>Consejos de cuidado, tendencias y la cultura de la barbería.</p>
      </section>

      <section className="blog-grid" aria-label="Listado de artículos">
        {posts.map((p) => (
          <article className="blog-card" key={p.id}>
            <img src={p.image} alt={p.alt || p.title} />
            <div className="blog-card-content">
              <h3>{p.title}</h3>
              <p>{p.excerpt}</p>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
