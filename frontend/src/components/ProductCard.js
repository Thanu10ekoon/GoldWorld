import React from 'react';
import './ProductCard.css';

function ProductCard({ product, onSelect }) {
  return (
    <div className="product-card">
      <div className="badge">{product.name.slice(0, 2).toUpperCase()}</div>
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <div className="foot">
        <span className="price">${Number(product.price).toFixed(2)}</span>
        <button type="button" onClick={() => onSelect(product)}>
          Order
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
