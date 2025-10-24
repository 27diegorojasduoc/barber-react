import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCarrito } from '../context/CartContext';
import './imperio.css'; 

const PRODUCTOS = [
  { id: 'prod-1', name: 'Shampoo Premium', price: 5000, description: 'Limpieza profunda y cuidado del cuero cabelludo',
    image: 'https://nissei.com/media/catalog/product/cache/24e3af3791642c18c52611620aeb2e21/p/i/pixelcut-export_1__1.png' },
  { id: 'prod-2', name: 'Cera para Cabello', price: 12000, description: 'Fijación y modelado de alta duración',
    image: 'https://w7.pngwing.com/pngs/957/834/png-transparent-hair-wax-cream-hair-styling-products-dreadlocks-rice-bran-oil-cream-oil-soap.png' },
  { id: 'prod-3', name: 'Aceite para Barba', price: 7000, description: 'Hidratación y suavidad para tu barba',
    image: 'https://www.extravagantebarber.cl/wp-content/uploads/2024/05/WEB-11.png' },
  { id: 'prod-4', name: 'Crema Hidratante', price: 6000, description: 'Hidratación profunda para cabello y cuero cabelludo',
    image: 'https://www.divinablk.com/images/virtuemart/product/crema_idratante_250ml_desktop_01.png' },
  { id: 'prod-5', name: 'Bálsamo para Barba', price: 7000, description: 'Suaviza y da forma a tu barba',
    image: 'https://images.ctfassets.net/f2o0m7zxveci/1ugSkfA93xc539Hnbpctb9/d4ea38636d27912cf76a665715bffe0e/img-product_2x.png' },
  { id: 'prod-6', name: 'Gel Fijador', price: 10000, description: 'Fijación fuerte y brillo natural',
    image: 'https://www.pamelita.cl/wp-content/uploads/160655.png' },
];

export default function ImperioBarber() {
  const navigate = useNavigate();
  const { listaItems, agregarItem, removerItem, vaciar, obtenerTotales } = useCarrito();
  const [abierto, setAbierto] = useState(false);

  const cantidadTotal = useMemo(
    () => listaItems.reduce((acc, it) => acc + (it.qty || 0), 0),
    [listaItems]
  );
  const totales = obtenerTotales();

  const toggleCart = () => setAbierto(v => !v);
  const checkout = () => { navigate('/checkout'); setAbierto(false); };
  const handleAdd = (p) => agregarItem({ id: p.id, name: p.name, price: p.price }, 1);

  return (
    <>
      <header className="ib-header">
        <div className="header-left">
          <img src="/im.webp" alt="Imperio Barber Logo" className="logo" />
          <nav>
            <ul>
              <li><a href="/index.html">Inicio</a></li>
              <li><a href="/servicios.html">Servicios</a></li>
              <li><a href="#productos">Productos</a></li>
              <li><a href="/reservas.html">Reservas</a></li>
              <li><a href="/blog.html">Blog</a></li>
              <li><a href="/barberos.html">Barberos</a></li>
              <li><a href="/contacto.html">Contacto</a></li>
            </ul>
          </nav>
        </div>
        <button type="button" className="header-cart" onClick={toggleCart} aria-label="Abrir carrito">
          <span className="cart-icon-header" aria-hidden>🛒</span>
          <span className="cart-count-header" id="cart-count">{cantidadTotal}</span>
        </button>
      </header>

      <main>
        <section className="hero"><div /></section>
        <section id="bottom">
          <div><h1>Agenda con nosotros</h1></div>
          <div><a href="/reservas.html" className="btn">Reserva tu Hora</a></div>
        </section>
      </main>

      <section id="vision-mision">
        <div className="vision-mision-container">
          <div className="vm-item">
            <h2>Nuestra Visión</h2>
            <p>Ser la barbería de referencia en la comunidad...</p>
          </div>
          <div className="vm-item">
            <h2>Nuestra Misión</h2>
            <p>Ofrecer servicios de barbería de alta calidad...</p>
          </div>
        </div>
      </section>

      <section id="informa">
        <h1>Sobre nosotros</h1>
        <p>Hace 3 años nació Imperio Barber en el corazón del barrio...</p>
      </section>

      <section id="productos">
        <h1>Productos para el Cuidado</h1>
        <div className="productos-grid">
          {PRODUCTOS.map((p) => (
            <article className="producto" key={p.id}>
              <img src={p.image} alt={p.name} />
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <span className="precio">
                {p.price.toLocaleString('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 })}
              </span>
              <button className="btn-comprar" onClick={() => handleAdd(p)}>Comprar</button>
              <div className="rating-container" data-product={p.name}>
                <div className="rating-stars" />
                <span className="rating-summary" />
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer><p>&copy; 2025 Imperio Barber | Todos los derechos reservados</p></footer>

      <div id="cart-modal" className={`cart-modal ${abierto ? 'abierto' : ''}`} aria-hidden={!abierto} role="dialog" aria-labelledby="cart-title">
        <div className="cart-content">
          <div className="cart-header">
            <h2 id="cart-title">Tu Carrito</h2>
            <button className="close-cart" onClick={toggleCart} aria-label="Cerrar carrito">&times;</button>
          </div>
          <div className="cart-items" id="cart-items">
            {listaItems.length === 0 ? (
              <p className="text-muted">Aún no tienes productos.</p>
            ) : (
              listaItems.map((it) => (
                <div className="cart-item" key={`${it.id}_${it.size ?? ''}`}>
                  <div className="ci-name">{it.name} {it.size ? <small>({it.size})</small> : null}</div>
                  <div className="ci-qty">x{it.qty}</div>
                  <div className="ci-price">
                    {(it.price * it.qty).toLocaleString('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 })}
                  </div>
                  <button className="ci-remove" onClick={() => removerItem(it.id, it.size ?? null)} aria-label={`Quitar ${it.name}`}>✕</button>
                </div>
              ))
            )}
          </div>
          <div className="cart-footer">
            <div className="cart-total">
              <strong>Total:&nbsp;</strong>
              <span id="cart-total">
                {totales.total.toLocaleString('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 })}
              </span>
            </div>
            <div className="cart-actions">
              <button className="btn-outline" onClick={vaciar}>Vaciar</button>
              <button className="btn-checkout" onClick={checkout}>Proceder al Pago</button>
            </div>
          </div>
        </div>
      </div>

      <a className="whatsapp-float"
         href="https://wa.me/56983544247?text=Hola%20Imperio%20Barber,%20tengo%20una%20consulta"
         target="_blank" rel="noreferrer" aria-label="WhatsApp">
        <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M19.11 17.34c-.27-.14-1.58-.78-1.82-.87..." />
        </svg>
      </a>
    </>
  );
}
