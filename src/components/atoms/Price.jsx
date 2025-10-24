export default function Price({ value }) {
  if (value == null) return null;
  return <span className="precio">{value.toLocaleString('es-CL', { style:'currency', currency:'CLP', maximumFractionDigits:0 })}</span>;
}