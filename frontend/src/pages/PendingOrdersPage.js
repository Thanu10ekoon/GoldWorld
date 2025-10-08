import React, { useEffect, useState } from 'react';
import client from '../api/client';
import DataTable from '../components/DataTable';
import './OrdersPages.css';

const headers = [
  { key: 'productName', label: 'Product' },
  { key: 'quantity', label: 'Qty' },
  { key: 'status', label: 'Status' },
  { key: 'createdAt', label: 'Created' }
];

function PendingOrdersPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    client
      .get('/orders/pending')
      .then((response) => {
        const mapped = response.data.orders.map((order) => ({
          ...order,
          createdAt: new Date(order.createdAt).toLocaleString()
        }));
        setRows(mapped);
      })
      .catch(() => setError('Unable to load pending orders.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="orders-section">
      <header>
        <h1>Pending Orders</h1>
        <p className="subtitle">Track outstanding orders awaiting fulfillment.</p>
      </header>
      {loading ? (
        <div className="loader">Loading...</div>
      ) : error ? (
        <div className="banner error">{error}</div>
      ) : (
        <DataTable headers={headers} rows={rows} emptyMessage="No pending orders." />
      )}
    </div>
  );
}

export default PendingOrdersPage;
