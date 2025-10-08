import React from 'react';
import './DataTable.css';

function DataTable({ headers, rows, emptyMessage }) {
  return (
    <div className="data-table">
      <table>
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header.key}>{header.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={headers.length} className="empty">
                {emptyMessage || 'No data available'}
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={row.id || Math.random()}>
                {headers.map((header) => (
                  <td key={header.key}>{row[header.key]}</td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default DataTable;
