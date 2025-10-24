export default function Button({ as: As='button', className='', ...props }) {
  return <As className={`btn ${className}`} {...props} />;
}