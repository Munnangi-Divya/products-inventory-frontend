import React, { useEffect, useState } from 'react';
import api from '../api/api';
import ProductRow from './ProductRow';
import InventorySidebar from './InventorySidebar';
export default function ProductsTable() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [selected, setSelected] = useState(null);
  useEffect(() => { fetchProducts(); }, [query, category]);
  async function fetchProducts() {
    const params = {};
    if (query) params.name = query;
    if (category) params.category = category;
    const res = await api.get('/products', { params });
    setProducts(res.data);
  }
  function onUpdated(updated) {
    setProducts(prev => prev.map(p => (p._id === updated._id ? updated : p)));
  }
  function onDeleted(id) {
    setProducts(prev => prev.filter(p => p._id !== id));
  }
  const categories = Array.from(new Set(products.map(p => p.category)));
  return (
    <div className="table-area">
      <div className="controls">
        <input placeholder="Search by name" value={query} onChange={e => setQuery(e.target.value)} />
        <select value={category} onChange={e => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <table className="products-table">
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Unit</th>
            <th>Category</th>
            <th>Brand</th>
            <th>Stock</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => <ProductRow key={p._id} product={p} onUpdated={onUpdated} onDeleted={onDeleted} onSelect={() => setSelected(p)} />)}
        </tbody>
      </table>
      <InventorySidebar product={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
