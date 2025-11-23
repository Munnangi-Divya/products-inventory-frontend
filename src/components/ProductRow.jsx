import React, { useState } from 'react';
import api from '../api/api';
export default function ProductRow({ product, onUpdated, onDeleted, onSelect }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: product.name, unit: product.unit, category: product.category, brand: product.brand, stock: product.stock, image: product.image });
  function change(k, v) { setForm(s => ({ ...s, [k]: v })); }
  async function save() {
    const payload = { ...form, changedBy: 'admin' };
    const res = await api.put(`/products/${product._id}`, payload);
    onUpdated(res.data);
    setEditing(false);
  }
  async function remove() {
    await api.delete(`/products/${product._id}`);
    onDeleted(product._id);
  }
  return (
    <tr>
      <td><img src={product.image || 'https://via.placeholder.com/40'} alt="" width="40" /></td>
      <td>{editing ? <input value={form.name} onChange={e => change('name', e.target.value)} /> : product.name}</td>
      <td>{editing ? <input value={form.unit} onChange={e => change('unit', e.target.value)} /> : product.unit}</td>
      <td>{editing ? <input value={form.category} onChange={e => change('category', e.target.value)} /> : product.category}</td>
      <td>{editing ? <input value={form.brand} onChange={e => change('brand', e.target.value)} /> : product.brand}</td>
      <td>{editing ? <input type="number" value={form.stock} onChange={e => change('stock', e.target.value)} /> : product.stock}</td>
      <td><span className={product.status === 'In Stock' ? 'label green' : 'label red'}>{product.status}</span></td>
      <td>
        {editing ? (
          <>
            <button onClick={save}>Save</button>
            <button onClick={() => { setEditing(false); setForm({ name: product.name, unit: product.unit, category: product.category, brand: product.brand, stock: product.stock, image: product.image }); }}>Cancel</button>
          </>
        ) : (
          <>
            <button onClick={() => setEditing(true)}>Edit</button>
            <button onClick={remove}>Delete</button>
            <button onClick={onSelect}>History</button>
          </>
        )}
      </td>
    </tr>
  );
}
