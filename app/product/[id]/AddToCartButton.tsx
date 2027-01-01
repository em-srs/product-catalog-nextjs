'use client';


import type Product from '@/app/types/product';
import CartQuantityControl from '@/app/components/CartQuantityControl';

export default function AddToCartButton({ product }: { product: Product }) {
  return <CartQuantityControl product={product} />;
}
