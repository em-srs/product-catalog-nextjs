import './globals.css';
import StoreProvider from './store/StoreProvider';
import { CartProvider } from './context/CartContext';
import TitleBar from './components/Webtitle';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <CartProvider>
            <TitleBar />
            {children}
          </CartProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
