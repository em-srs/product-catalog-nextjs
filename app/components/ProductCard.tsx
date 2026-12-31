'use client';

import Image from 'next/image';
import Link from 'next/link';
import type Product from '../types/product';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <article className="product-card">
      <div className="product-image-area" aria-hidden="true">
        <Image src={product.thumbnail} alt="" fill sizes="(max-width: 520px) 100vw, (max-width: 800px) 50vw, (max-width: 1100px) 33vw, 25vw" />
      </div>
      <div className="product-card-content">
        <p className="product-category">{product.category}</p>
        <h2 className="product-title">{product.title}</h2>
        <p className="product-description">{product.description}</p>
        <div className="product-card-footer">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <button type="button" onClick={addItem} className="AddtoCartButton">
            Add to cart
          </button>
          <Link href={`/product/${product.id}`} className="MoreInfoButton">
            More Info...
          </Link>
        </div>
      </div>
    </article>
  ); 
}
