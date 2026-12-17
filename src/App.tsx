import { useEffect, useState } from 'react';
import { ThemeProvider } from 'styled-components';
import { theme } from './styles/theme';
import { GlobalStyle } from './styles/GlobalStyle';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Catalog } from './components/Catalog';
import { CartDrawer } from './components/CartDrawer';
import { HowToOrder, Visit, SiteFooter } from './components/Sections';
import { Skeleton } from './components/Skeleton';
import {
  addToCart,
  setQty,
  cartCount,
  type CartState,
} from './cart';
import type { Product } from './data/products';
import { playAddSound, playRemoveSound } from './hooks/sound';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState<CartState>({});
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 750);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.body.style.overflow = cartOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [cartOpen]);

  const handleAdd = (product: Product) => {
    setCart((current) => addToCart(current, product));
    playAddSound();
  };

  const handleSetQty = (id: string, qty: number) => {
    setCart((current) => {
      const previous = current[id]?.qty ?? 0;
      if (qty > previous) playAddSound();
      else playRemoveSound();
      return setQty(current, id, qty);
    });
  };

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <Header count={cartCount(cart)} onOpenCart={() => setCartOpen(true)} />
      {loading ? (
        <Skeleton />
      ) : (
        <main>
          <Hero />
          <Catalog onAdd={handleAdd} />
          <HowToOrder />
          <Visit />
        </main>
      )}
      <SiteFooter />
      <CartDrawer
        open={cartOpen}
        cart={cart}
        onClose={() => setCartOpen(false)}
        onSetQty={handleSetQty}
      />
    </ThemeProvider>
  );
}
