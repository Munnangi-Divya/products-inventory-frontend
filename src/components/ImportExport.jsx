import React, { useRef } from 'react';
import api from '../api/api';
export default function ImportExport() {
  const fileRef = useRef();
  async function onImport() {
    const f = fileRef.current.files[0];
    if (!f) return;
    const fd = new FormData();
    fd.append('file', f);
    await api.post('/products/import', fd);
    window.location.reload();
  }
  async function onExport() {
    const res = await api.get('/products/export', { responseType: 'blob' });
    const url = window.URL.createObjectURL(res.data);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'products.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
  return (
    <div className="import-export">
      <input ref={fileRef} type="file" accept=".csv" />
      <button onClick={onImport}>Import</button>
      <button onClick={onExport}>Export</button>
    </div>
  );
}
