'use client';

import { useCart } from '../context/CartContext';
import Link from 'next/link';

export default function TitleBar() {
  const { itemCount } = useCart();



  
  return (
    <header className="Webtitle">
      <div className="title-bar-content">
        <h1 className="title-name">Zen Catalog</h1>
        <Link href="/cart" className="CartButton" aria-label={`Cart with ${itemCount} items`}>
          Cart: {itemCount}
        </Link>
      </div>
    </header>
  );
}
