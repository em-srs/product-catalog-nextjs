'use client';

import { useCart } from '@/app/context/CartContext';

export default function AddToCartButton() {
  const { addItem } = useCart();

  return (
    <button
      type="button"
      onClick={addItem}
      style={{ padding: '10px 20px', marginTop: '12px' }}
    >
      Add to cart
    </button>
  );
}
