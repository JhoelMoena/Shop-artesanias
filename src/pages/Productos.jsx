import { useState } from 'react';
import { products } from '../data/products';
import ProductList from '../components/ProductList';
import './Productos.css';

const Productos = () => {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  
  // Obtener categorías únicas
  const categories = ['Todos', ...new Set(products.map(p => p.category))];
  
  // Filtrar productos por categoría
  const filteredProducts = selectedCategory === 'Todos'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="productos-page">
      <div className="productos-header">
        <h1>Nuestros Productos</h1>
        <p>Explora nuestra colección de artesanías únicas</p>
      </div>

      <div className="filter-container">
        <div className="filter-buttons">
          {categories.map(category => (
            <button
              key={category}
              className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <ProductList 
        products={filteredProducts} 
        title={selectedCategory === 'Todos' ? 'Todos los Productos' : `Productos de ${selectedCategory}`}
      />
    </div>
  );
};

export default Productos;

