import { Outlet } from 'react-router-dom';
import AppLogo from './AppLogo';
import CartButton from './CartButton';
import CartModal from './CartModal';
import Footer from './Footer';
import OrderModal from './OrderModal';

export default function Layout() {
  return (
    <div className="min-h-screen pb-20 bg-background">
      <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
          <AppLogo size="md" linkToHome />
          <CartButton />
        </div>
      </header>
      <main className="max-w-lg mx-auto px-4 py-5 fade-in-up">
        <Outlet />
      </main>
      <Footer />
      <CartModal />
      <OrderModal />
    </div>
  );
}
