import ProductCard from './ProductCard';
import './ProductList.css';

const ProductList = ({ products, title = "Nuestros Productos" }) => {
  if (!products || products.length === 0) {
    return (
      <div className="product-list-empty">
        <p>No se encontraron productos.</p>
      </div>
    );
  }

  return (
    <div className="product-list-container">
      <h2 className="product-list-title">{title}</h2>
      <div className="product-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;

