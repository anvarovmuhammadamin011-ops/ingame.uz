import { useState } from 'react';
import { X, CheckCircle } from 'lucide-react';
import AppLogo from './AppLogo';
import { useCart } from '../context/CartContext';

export default function OrderModal() {
  const { orderOpen, setOrderOpen, clearCart, totalPrice } = useCart();
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    phone: '',
  });
  const [submitted, setSubmitted] = useState(false);

  if (!orderOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    clearCart();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setOrderOpen(false);
      setForm({ firstName: '', lastName: '', phone: '' });
    }, 1500);
  };

  const update = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="overlay" onClick={() => setOrderOpen(false)} aria-hidden />
      <div className="relative w-full max-w-md surface p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <AppLogo size="sm" showText={false} />
            <h2 className="text-base font-semibold font-heading text-foreground">Buyurtma berish</h2>
          </div>
          <button type="button" onClick={() => setOrderOpen(false)} className="btn-ghost p-1.5">
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center">
            <CheckCircle className="w-12 h-12 text-success mx-auto mb-3" />
            <p className="font-medium text-foreground">Buyurtma qabul qilindi</p>
          </div>
        ) : (
          <>
            <p className="text-sm text-muted mb-4">
              Jami:{' '}
              <span className="text-price">
                {new Intl.NumberFormat('uz-UZ').format(totalPrice)} so'm
              </span>
            </p>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="text-sm font-medium text-muted">Ism</label>
                <input
                  required
                  value={form.firstName}
                  onChange={update('firstName')}
                  className="input-field mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-muted">Familiya</label>
                <input
                  required
                  value={form.lastName}
                  onChange={update('lastName')}
                  className="input-field mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-muted">Telefon raqam</label>
                <div className="flex mt-1">
                  <span className="inline-flex items-center px-3 rounded-l-xl border border-r-0 border-border bg-card-muted text-sm text-muted">
                    +998
                  </span>
                  <input
                    required
                    type="tel"
                    pattern="[0-9]{9}"
                    placeholder="901234567"
                    value={form.phone}
                    onChange={update('phone')}
                    className="input-field rounded-l-none flex-1"
                  />
                </div>
              </div>
              <button type="submit" className="w-full py-3 btn-primary font-semibold mt-1">
                <CheckCircle className="w-5 h-5" /> Buyurtma berish
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
