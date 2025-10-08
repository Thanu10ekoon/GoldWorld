import React, { useEffect, useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import client from '../api/client';
import MetricCard from '../components/MetricCard';
import './ReportsPage.css';

function ReportsPage({ embedded }) {
  const [summary, setSummary] = useState(null);
  const [statusData, setStatusData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([client.get('/reports/dashboard'), client.get('/reports/orders/status')])
      .then(([summaryResponse, statusResponse]) => {
        setSummary(summaryResponse.data.summary);
        setStatusData(statusResponse.data.data);
      })
      .catch(() => setError('Unable to load analytics.'))
      .finally(() => setLoading(false));
  }, []);

  const chartData = useMemo(() => {
    const total = statusData.reduce((acc, item) => acc + item.count, 0) || 1;
    return statusData.map((item) => ({
      ...item,
      percentage: Math.round((item.count / total) * 100)
    }));
  }, [statusData]);

  if (loading) {
    return <div className="loader">Loading...</div>;
  }

  if (error) {
    return <div className="banner error">{error}</div>;
  }

  return (
    <div className={`reports ${embedded ? 'embedded' : ''}`}>
      <header>
        <div>
          <h1>{embedded ? 'Overview' : 'Reports'}</h1>
          <p className="subtitle">High-level metrics to guide your daily operations.</p>
        </div>
      </header>
      <div className="grid">
        <MetricCard title="Total Orders" value={summary?.totalOrders ?? 0} accent="accent" />
        <MetricCard title="Pending" value={summary?.pendingOrders ?? 0} />
        <MetricCard
          title="Total Revenue"
          value={`$${Number(summary?.totalRevenue || 0).toLocaleString(undefined, {
            minimumFractionDigits: 2
          })}`}
        />
        <MetricCard title="Top Product" value={summary?.topProduct || 'N/A'} />
      </div>
      <section className="chart">
        <h2>Orders by status</h2>
        <div className="bars">
          {chartData.length === 0 ? (
            <p className="empty">No order data yet.</p>
          ) : (
            chartData.map((item) => (
              <div key={item.status} className="bar">
                <div className="label">
                  <span>{item.status}</span>
                  <span>{item.count}</span>
                </div>
                <div className="track">
                  <div className="fill" style={{ width: `${item.percentage}%` }} />
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

ReportsPage.propTypes = {
  embedded: PropTypes.bool
};

ReportsPage.defaultProps = {
  embedded: false
};

export default ReportsPage;
