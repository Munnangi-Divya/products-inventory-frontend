import React from 'react';
import Header from './components/Header';
import ProductsTable from './components/ProductsTable';
export default function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <ProductsTable />
      </main>
    </div>
  );
}
