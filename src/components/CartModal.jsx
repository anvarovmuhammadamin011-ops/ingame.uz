import { X, Plus, Minus } from 'lucide-react';
import AppLogo from './AppLogo';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';

export default function CartModal() {
  const {
    items,
    cartOpen,
    setCartOpen,
    removeFromCart,
    updateQuantity,
    totalPrice,
    isLoggedIn,
    setOrderOpen,
    setIsLoggedIn,
  } = useCart();

  if (!cartOpen) return null;

  const handleCheckout = () => {
    if (!isLoggedIn) return;
    setCartOpen(false);
    setOrderOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="overlay" onClick={() => setCartOpen(false)} aria-hidden />
      <div className="relative w-full max-w-md max-h-[85vh] modal-sheet flex flex-col overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-2">
            <AppLogo size="sm" showText={false} />
            <h2 className="text-base font-semibold font-heading text-foreground">Savatcha</h2>
          </div>
          <button type="button" onClick={() => setCartOpen(false)} className="btn-ghost p-1.5">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
          {items.length === 0 ? (
            <p className="text-center text-muted py-10 text-sm">Savatcha bo'sh</p>
          ) : (
            items.map((item) => (
              <div key={item.key} className="surface-muted p-3 flex gap-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 object-cover rounded-xl"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium truncate text-foreground">{item.name}</h3>
                  <p className="text-price text-sm">{formatPrice(item.price)}</p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.key, -1)}
                      className="w-7 h-7 rounded-lg border border-border bg-card flex items-center justify-center hover:border-accent/40 transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-sm font-medium w-5 text-center">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.key, 1)}
                      className="w-7 h-7 rounded-lg border border-border bg-card flex items-center justify-center hover:border-accent/40 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.key)}
                      className="ml-auto text-danger p-1 hover:opacity-80"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-4 border-t border-border space-y-3">
            <div className="flex justify-between font-semibold">
              <span className="text-foreground">Jami</span>
              <span className="text-price text-lg">{formatPrice(totalPrice)}</span>
            </div>
            {!isLoggedIn && (
              <div className="rounded-xl border border-accent/20 bg-accent-soft p-3 text-sm">
                <p className="text-foreground mb-2">Buyurtma uchun avval kiring</p>
                <button
                  type="button"
                  onClick={() => setIsLoggedIn(true)}
                  className="w-full py-2 btn-primary text-sm"
                >
                  Kirish
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={handleCheckout}
              disabled={!isLoggedIn}
              className="w-full py-3 btn-primary font-semibold disabled:opacity-50"
            >
              Buyurtma rasmiylashtirish
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
