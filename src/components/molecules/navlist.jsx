import { NavLink } from 'react-router-dom';

export default function NavList() {
  const links = [
    { to: '/home', label: 'Inicio' },
    { to: '/servicios', label: 'Servicios' },
    { to: '/home#productos', label: 'Productos' },
    { to: '/reservas', label: 'Reservas' },
    { to: '/blog', label: 'Blog' },
    { to: '/barberos', label: 'Barberos' },
    { to: '/contacto', label: 'Contacto' },
  ];

  return (
    <nav>
      <ul>
        {links.map(link => (
          <li key={link.label}>
            <NavLink
              to={link.to}
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

