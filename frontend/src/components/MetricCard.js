import React from 'react';
import './MetricCard.css';

function MetricCard({ title, value, accent }) {
  return (
    <div className={`metric-card ${accent || ''}`}>
      <p className="metric-title">{title}</p>
      <p className="metric-value">{value}</p>
    </div>
  );
}

export default MetricCard;
