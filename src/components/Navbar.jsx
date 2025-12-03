import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">🎨</span>
          <span className="logo-text">Artesanías</span>
        </Link>
        
        <ul className="navbar-menu">
          <li className="navbar-item">
            <Link 
              to="/" 
              className={`navbar-link ${location.pathname === '/' ? 'active' : ''}`}
            >
              Inicio
            </Link>
          </li>
          <li className="navbar-item">
            <Link 
              to="/productos" 
              className={`navbar-link ${location.pathname === '/productos' ? 'active' : ''}`}
            >
              Productos
            </Link>
          </li>
          <li className="navbar-item">
            <Link 
              to="/carrito" 
              className={`navbar-link cart-link ${location.pathname === '/carrito' ? 'active' : ''}`}
            >
              <span>Carrito</span>
              {totalItems > 0 && (
                <span className="cart-badge">{totalItems}</span>
              )}
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

