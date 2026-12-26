import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ShoppingCart } from './components/ShoppingCart';
import { CartProvider, useCart } from './context/CartContext';
import { CheckoutPage } from './pages/CheckoutPage';
import { Confirmation } from './pages/Confirmation';
import { Home } from './pages/Home';
import { MenuPage } from './pages/MenuPage';
import type { AppPage, OrderSnapshot } from './types';

function pathToPage(pathname: string): AppPage {
  switch (pathname) {
    case '/menu':
      return 'menu';
    case '/checkout':
      return 'checkout';
    case '/order-handoff':
      return 'confirmation';
    default:
      return 'home';
  }
}

function pageToPath(page: AppPage): string {
  switch (page) {
    case 'menu':
      return '/menu';
    case 'checkout':
      return '/checkout';
    case 'confirmation':
      return '/order-handoff';
    default:
      return '/';
  }
}

function AppShell() {
  const { totals, lastOrder } = useCart();
  const [currentPage, setCurrentPage] = useState<AppPage>(() =>
    pathToPage(window.location.pathname)
  );
  const [preparedOrder, setPreparedOrder] = useState<OrderSnapshot | null>(
    () => lastOrder
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(pathToPage(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((page: AppPage, sectionId?: string) => {
    const targetPath = pageToPath(page);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setCurrentPage(page);

    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleOrderNow = useCallback(() => {
    if (totals.itemCount > 0) {
      navigate('checkout');
    } else {
      navigate('menu');
    }
  }, [totals.itemCount, navigate]);

  const handleOrderPrepared = useCallback(
    (order: OrderSnapshot) => {
      setPreparedOrder(order);
      navigate('confirmation');
    },
    [navigate]
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#F9F0E8] text-[#321B18]">
      <Navbar currentPage={currentPage} onNavigate={navigate} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <Home onNavigate={navigate} onOrderNow={handleOrderNow} />
        )}
        {currentPage === 'menu' && (
          <MenuPage onGoToCheckout={() => navigate('checkout')} />
        )}
        {currentPage === 'checkout' && (
          <CheckoutPage
            onBackToMenu={() => navigate('menu')}
            onOrderPrepared={handleOrderPrepared}
          />
        )}
        {currentPage === 'confirmation' && (
          <Confirmation
            order={preparedOrder || lastOrder}
            onReturnHome={() => navigate('home', 'home')}
            onBrowseMenu={() => navigate('menu')}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />

      <ShoppingCart
        onCheckout={() => navigate('checkout')}
        onBrowseMenu={() => navigate('menu')}
      />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppShell />
    </CartProvider>
  );
}
