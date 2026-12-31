'use client';

import { useCart } from '../context/CartContext';

export default function TitleBar() {
  const { itemCount } = useCart();

  return (
    <header className="Webtitle">
      <div className="title-bar-content">
        <h1 className="title-name">Zen Catalog</h1>
        <p className="CartButton">
          Cart: {itemCount}
        </p>
      </div>
    </header>
  );
}
