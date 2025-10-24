import { useMemo, useState } from 'react';
import HeaderBar from '../organisms/HeaderBar';
import HomeSections from '../organisms/HomeSections';
import CatalogArea from '../organisms/CatalogArea';
import OverlayCart from '../organisms/OverlayCart';
import Footer from '../organisms/Footer';
import { products } from '../../data/products';

export default function Home() {
  const [open, setOpen] = useState(false);
  const [cart, setCart] = useState([]);

  const count = useMemo(() => cart.reduce((s, i) => s + i.qty, 0), [cart]);
  const total = useMemo(() => cart.reduce((s, i) => s + i.price * i.qty, 0), [cart]);

  const add = (p) =>
    setCart((prev) => {
      const f = prev.find((x) => x.id === p.id);
      return f
        ? prev.map((x) => (x.id === p.id ? { ...x, qty: x.qty + 1 } : x))
        : [...prev, { ...p, qty: 1 }];
    });

  const remove = (id) => setCart((prev) => prev.filter((x) => x.id !== id));

  return (
    <>
      <HeaderBar count={count} onToggleCart={() => setOpen((v) => !v)} />

      <section className="hero-banner">
        <img src="imagenes/new.png" alt="Imperio Barber" className="hero-image" />
      </section>

      <HomeSections />
      <CatalogArea items={products} onAdd={add} />
      <Footer />

      <OverlayCart
        open={open}
        items={cart}
        total={total}
        onClose={() => setOpen(false)}
        onCheckout={() => alert('Ir a checkout')}
        onRemove={remove}
      />
    </>
  );
}
