import { NavLink } from 'react-router-dom';

export default function HeaderBar({ count = 0, onToggleCart }) {
  const links = [
    { to: '/home', label: 'Inicio' },
    { to: '/servicios', label: 'Servicios' },
    { to: '/home#productos', label: 'Productos' },
    { to: '/reservas', label: 'Reservas' },
    { to: '/blog', label: 'Blog' },
    { to: '/barberos', label: 'Barberos' },
    { to: '/contacto', label: 'Contacto' },
    { to: '/login', label: 'Login' }
  ];

  return (
    <header>
      <div className="header-left">
        <img src="/im.webp" alt="Imperio Barber Logo" className="logo" />
        <nav>
          <ul>
            {links.map((l) => (
              <li key={l.label}>
                <NavLink
                  to={l.to}
                  className={({ isActive }) => (isActive ? 'active' : '')}
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <button
        className="header-cart"
        onClick={onToggleCart}
        aria-label="Abrir carrito"
      >
        <span className="cart-icon-header">🛒</span>
        <span className="cart-count-header" id="cart-count">
          {count}
        </span>
      </button>
    </header>
  );
}
