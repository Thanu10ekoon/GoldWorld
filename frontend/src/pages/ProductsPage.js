import React, { useEffect, useState } from 'react';
import client from '../api/client';
import ProductCard from '../components/ProductCard';
import './ProductsPage.css';

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [selected, setSelected] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    client
      .get('/products')
      .then((response) => setProducts(response.data.products))
      .catch(() => setError('Unable to load products.'))
      .finally(() => setLoading(false));
  }, []);

  const handleOrder = async (product) => {
    setSelected(product);
    setQuantity(1);
    setMessage('');
    setError('');
  };

  const submitOrder = async (event) => {
    event.preventDefault();
    if (!selected) return;
    try {
      const response = await client.post('/orders', {
        productId: selected.id,
        quantity: Number(quantity)
      });
      setMessage(`Order #${response.data.order.id} placed successfully.`);
      setSelected(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to place order.');
    }
  };

  return (
    <div className="section">
      <header className="section-head">
        <div>
          <h1>Products</h1>
          <p className="subtitle">Choose the next piece to craft and fulfill.</p>
        </div>
      </header>
      {loading ? (
        <div className="loader">Loading...</div>
      ) : (
        <div className="catalogue">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onSelect={handleOrder} />
          ))}
        </div>
      )}
      {(message || error) && <div className={`banner ${error ? 'error' : ''}`}>{message || error}</div>}
      {selected && (
        <form className="order-form" onSubmit={submitOrder}>
          <h3>Order {selected.name}</h3>
          <label htmlFor="quantity">Quantity</label>
          <input
            id="quantity"
            type="number"
            min="1"
            value={quantity}
            onChange={(event) => setQuantity(event.target.value)}
          />
          <div className="actions">
            <button type="submit">Confirm order</button>
            <button type="button" className="ghost" onClick={() => setSelected(null)}>
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default ProductsPage;
