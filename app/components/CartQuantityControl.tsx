'use client';

import type Product from '../types/product';
import { useCart } from '../context/CartContext';

export default function CartQuantityControl({ product }: { product: Product }) {
  const { addItem, getItemQuantity, removeItem } = useCart();
  const quantity = getItemQuantity(product.id);

  if (quantity === 0) {
    return (
      <button
        type="button"
        onClick={() => addItem(product)}
        className="AddtoCartButton"
      >
        Add to cart
      </button>
    );
  }

  return (
    <div
      className="cart-quantity-control"
      role="group"
      aria-label={`${product.title} quantity`}
    >
      <button
        type="button"
        onClick={() => removeItem(product.id)}
        aria-label={`Decrease ${product.title} quantity`}
      >
        -
      </button>
      <span aria-live="polite">{quantity}</span>
      <button
        type="button"
        onClick={() => addItem(product)}
        aria-label={`Increase ${product.title} quantity`}
      >
        +
      </button>
    </div>
  );
}
