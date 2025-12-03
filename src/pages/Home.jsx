import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductList from '../components/ProductList';
import './Home.css';

const Home = () => {
  // Mostrar solo los primeros 6 productos en la página de inicio
  const featuredProducts = products.slice(0, 6);

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Artesanías Hechas a Mano</h1>
          <p className="hero-subtitle">
            Descubre piezas únicas creadas con pasión y dedicación por artesanos talentosos
          </p>
          <Link to="/productos" className="hero-button">
            Ver Todos los Productos
          </Link>
        </div>
      </section>

      <section className="features">
        <div className="features-container">
          <div className="feature">
            <span className="feature-icon">✨</span>
            <h3>Hecho a Mano</h3>
            <p>Cada pieza es única y creada con cuidado artesanal</p>
          </div>
          <div className="feature">
            <span className="feature-icon">🚚</span>
            <h3>Envío Rápido</h3>
            <p>Entregamos tus artesanías de forma segura y rápida</p>
          </div>
          <div className="feature">
            <span className="feature-icon">💝</span>
            <h3>Regalo Perfecto</h3>
            <p>Ideal para regalar a tus seres queridos</p>
          </div>
        </div>
      </section>

      <section className="featured-products">
        <ProductList products={featuredProducts} title="Productos Destacados" />
        <div className="view-all-container">
          <Link to="/productos" className="view-all-button">
            Ver Todos los Productos →
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;

