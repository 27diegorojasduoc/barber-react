export default function Footer({ brand = 'Imperio Barber', year = new Date().getFullYear() }) {
  return (
    <footer className="site-footer">
      <p>&copy; {year} {brand} | Todos los derechos reservados</p>
    </footer>
  );
}
