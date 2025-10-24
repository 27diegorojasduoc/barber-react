export default function OverlayCart({ open = false, items = [], total = 0, onClose, onCheckout, onRemove }) {
  return (
    <div id="cart-modal" className={`cart-modal ${open ? 'abierto' : ''}`} aria-hidden={!open} role="dialog" aria-labelledby="cart-title">
      <div className="cart-content">
        <div className="cart-header">
          <h2 id="cart-title">Tu Carrito</h2>
          <button className="close-cart" onClick={onClose} aria-label="Cerrar">&times;</button>
        </div>

        <div className="cart-items" id="cart-items">
          {items.length === 0 ? (
            <p className="text-muted">Aún no tienes productos.</p>
          ) : (
            items.map(it => (
              <div className="cart-item" key={it.id}>
                <div className="ci-name">{it.name}</div>
                <div className="ci-qty">x{it.qty}</div>
                <div className="ci-price">
                  {(it.price * it.qty).toLocaleString('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 })}
                </div>
                <button className="ci-remove" onClick={() => onRemove?.(it.id)}>✕</button>
              </div>
            ))
          )}
        </div>

        <div className="cart-footer">
          <div className="cart-total">
            <strong>Total: </strong>
            <span id="cart-total">{total.toLocaleString('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 })}</span>
          </div>
          <button className="btn-checkout" onClick={onCheckout}>Proceder al Pago</button>
        </div>
      </div>
    </div>
  );
}
