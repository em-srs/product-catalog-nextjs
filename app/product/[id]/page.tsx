import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type Product from '@/app/types/product';
import AddToCartButton from './AddToCartButton';

export const instant = false;

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const response = await fetch(
    `https://dummyjson.com/products/${encodeURIComponent(id)}`,
    { cache: 'no-store' },
  );

  if (response.status === 404) {
    notFound();
  }

  if (!response.ok) {
    throw new Error(`Product request failed (${response.status}).`);
  }

  const product = (await response.json()) as Product;

  return (
    <section>
      <Link
        href="/products-page"
        style={{
          display: 'inline-block',
          marginBottom: '20px',
          padding: '6px 12px',
        }}
      >
        ← Back to Catalog
      </Link>

      <div
        style={{
          display: 'flex',
          gap: '30px',
          border: '1px solid #ccc',
          padding: '20px',
          flexWrap: 'wrap',
        }}
      >

        
        <Image
          src={product.thumbnail}
          alt={product.title}
          width={250}
          height={250}
          style={{ objectFit: 'contain' }}
        />

        <div style={{ maxWidth: '500px' }}>
          <h2>{product.title}</h2>
          <p style={{ color: '#666' }}>Category: {product.category}</p>
          <h3>${product.price.toFixed(2)}</h3>
          <p>{product.description}</p>
          <AddToCartButton product={product} />
        </div>
      </div>
    </section>
  );
}
