import React, { useEffect, useState } from 'react';
import client from '../api/client';
import DataTable from '../components/DataTable';
import './OrdersPages.css';

const headers = [
  { key: 'id', label: 'Order #' },
  { key: 'productName', label: 'Product' },
  { key: 'quantity', label: 'Qty' },
  { key: 'status', label: 'Status' },
  { key: 'totalPrice', label: 'Total ($)' },
  { key: 'createdAt', label: 'Created' }
];

function OrdersPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    client
      .get('/orders')
      .then((response) => {
        const mapped = response.data.orders.map((order) => ({
          ...order,
          totalPrice: Number(order.totalPrice).toFixed(2),
          createdAt: new Date(order.createdAt).toLocaleString()
        }));
        setRows(mapped);
      })
      .catch(() => setError('Unable to load orders.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="orders-section">
      <header>
        <h1>All Orders</h1>
        <p className="subtitle">View the full trail of orders with their financials.</p>
      </header>
      {loading ? (
        <div className="loader">Loading...</div>
      ) : error ? (
        <div className="banner error">{error}</div>
      ) : (
        <DataTable headers={headers} rows={rows} emptyMessage="No orders yet." />
      )}
    </div>
  );
}

export default OrdersPage;
