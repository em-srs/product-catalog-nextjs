'use client';

import { useState } from 'react';
import ProductCard from './ProductCard';
import type Product from '../types/product';

export default function ProductSearch({ products }: { products: Product[] }) {
  const [query, setQuery] = useState('');
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <>
      <div className="product-search">
        <label htmlFor="product-search" className="visually-hidden">Search products by name</label>
        <input
          id="product-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search products by name"
        />
      </div>


      
      <div className="product-grid">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}
