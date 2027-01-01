import ProductSearch from '../components/ProductSearch';
import type Product from '../types/product';

async function fetchProducts(limit: number): Promise<Product[]> {
  const response = await fetch(`https://dummyjson.com/products?limit=${limit}`, {
    next: { revalidate: 3600 },
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.status}`);
  }

  const data = (await response.json()) as { products: Product[] };
  return data.products;
}

export default async function ProductsPage() {
  const products = await fetchProducts(30);

  return (
    <>
      <h2 className="page-title">Products</h2>
      <ProductSearch products={products} />
    </>
  );
}
