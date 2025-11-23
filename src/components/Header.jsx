import React from 'react';
import ImportExport from './ImportExport';
export default function Header() {
  return (
    <header className="header">
      <h1>Product Inventory</h1>
      <div className="header-right">
        <ImportExport />
      </div>
    </header>
  );
}
