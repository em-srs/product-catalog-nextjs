import type { Metadata } from 'next';
import { CartProvider } from './context/CartContext';
import TitleBar from './components/Webtitle';
import './globals.css';

export const metadata: Metadata = {
  title: 'Product Catalog',
  description: 'Browse products and manage your cart',
};


export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <TitleBar />
          <main className="MainLayout">{children}</main>
        </CartProvider>
      </body>
    </html>
  );
}
