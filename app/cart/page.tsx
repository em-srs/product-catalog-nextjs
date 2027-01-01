'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import CartQuantityControl from '../components/CartQuantityControl';
import { useCart } from '../context/CartContext';

export default function CheckoutPage() {
  const { items, clearItems } = useCart();
  const [orderComplete, setOrderComplete] = useState(false);

  function handleCheckout() {
    clearItems();
    setOrderComplete(true);
  }

  if (orderComplete) {
    return (
      <section className="checkout-page checkout-success" aria-live="polite">
        <h2>Order successful!</h2>
        {/* <p>Your cart is now empty.</p> */}
        <Link
          href="/products-page"
          className="checkout-catalog-button"
          onClick={() => setOrderComplete(false)}
        >
          Browse catalog again
        </Link>
      </section>
    );
  }

  return (
    <section className="checkout-page">
      <div className="checkout-heading">
        <h2 className="page-title">Your cart</h2>
        <Link href="/products-page" className="checkout-back-link">Continue shopping</Link>
      </div>

      {items.length === 0 ? (
        <div className="checkout-empty">
          <p>Your cart is empty.</p>
          <Link href="/products-page" className="checkout-back-link">Browse products</Link>
        </div>
      ) : (
        <>
          <ul className="checkout-items">
            {items.map((item) => (
              <li key={item.id} className="checkout-item">
                <div className="checkout-item-image">
                  <Image src={item.thumbnail} alt="" fill sizes="72px" />
                </div>
                <p className="checkout-item-title">{item.title}</p>
                <div className="checkout-item-quantity">
                  <span>Quantity</span>
                  <CartQuantityControl product={item} />
                </div>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="checkout-catalog-button checkout-submit-button"
            onClick={handleCheckout}
          >
            Checkout
          </button>
        </>
      )}
    </section>
  );
}
