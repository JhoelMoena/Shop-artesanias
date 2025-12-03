import { Link, useLocation } from 'react-router-dom';
import './PedidoExitoso.css';

const PedidoExitoso = () => {
  const location = useLocation();
  const pedido = location.state?.pedido;

  if (!pedido) {
    return (
      <div className="pedido-exitoso-page">
        <div className="success-container">
          <h2>No hay información del pedido</h2>
          <Link to="/" className="home-button">Volver al Inicio</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pedido-exitoso-page">
      <div className="success-container">
        <div className="success-icon">✅</div>
        <h1>¡Pedido Realizado con Éxito!</h1>
        <p className="success-message">
          Gracias por tu compra. Hemos recibido tu pedido y te enviaremos un email de confirmación pronto.
        </p>

        <div className="pedido-details">
          <h2>Detalles del Pedido</h2>
          
          <div className="detail-section">
            <h3>Información de Contacto</h3>
            <p><strong>Nombre:</strong> {pedido.nombre}</p>
            <p><strong>Email:</strong> {pedido.email}</p>
            <p><strong>Teléfono:</strong> {pedido.telefono}</p>
          </div>

          <div className="detail-section">
            <h3>Dirección de Envío</h3>
            <p>{pedido.direccion}</p>
            <p>{pedido.ciudad}, {pedido.codigoPostal}</p>
          </div>

          <div className="detail-section">
            <h3>Método de Pago</h3>
            <p>
              {pedido.metodoPago === 'tarjeta' && '💳 Tarjeta de Crédito/Débito'}
              {pedido.metodoPago === 'paypal' && '🅿️ PayPal'}
              {pedido.metodoPago === 'transferencia' && '🏦 Transferencia Bancaria'}
            </p>
          </div>

          <div className="detail-section">
            <h3>Productos</h3>
            <div className="productos-list">
              {pedido.items.map(item => (
                <div key={item.id} className="producto-item">
                  <span>{item.name} x{item.quantity}</span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="total-section">
            <h3>Total: ${pedido.total.toFixed(2)}</h3>
          </div>
        </div>

        <div className="success-actions">
          <Link to="/productos" className="action-button">
            Seguir Comprando
          </Link>
          <Link to="/" className="action-button secondary">
            Volver al Inicio
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PedidoExitoso;

