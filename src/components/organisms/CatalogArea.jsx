import ProductCard from '../molecules/ProductCard';

export default function CatalogArea({ items = [], onAdd }) {
  return (
    <section id="productos">
      <h1>Productos para el Cuidado</h1>
      <div className="productos-grid">
        {items.map(p => <ProductCard key={p.id} product={p} onAdd={onAdd} />)}
      </div>
    </section>
  );
}
