import React, { useEffect, useState } from 'react';
import api from '../api/api';
export default function InventorySidebar({ product, onClose }) {
  const [logs, setLogs] = useState([]);
  useEffect(() => {
    if (!product) return;
    fetchLogs();
  }, [product]);
  async function fetchLogs() {
    const res = await api.get(`/products/${product._id}/history`);
    setLogs(res.data);
  }
  if (!product) return null;
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h3>{product.name} - History</h3>
        <button onClick={onClose}>Close</button>
      </div>
      <table className="history-table">
        <thead>
          <tr><th>Date</th><th>Old</th><th>New</th><th>By</th></tr>
        </thead>
        <tbody>
          {logs.map(l => (
            <tr key={l._id}>
              <td>{new Date(l.timestamp).toLocaleString()}</td>
              <td>{l.oldStock}</td>
              <td>{l.newStock}</td>
              <td>{l.changedBy}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </aside>
  );
}
