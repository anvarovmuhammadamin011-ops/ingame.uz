import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sun, Moon, Package, FileText, LogOut, ChevronDown, ChevronUp, ChevronRight, User } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import AppLogo from '../components/AppLogo';
import { mockOrders } from '../data/orders';

const orderCount = mockOrders.length;

export default function Profile() {
  const { isDark, toggleTheme } = useTheme();
  const { isLoggedIn, setIsLoggedIn } = useCart();
  const [aboutOpen, setAboutOpen] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <div className="space-y-4">
      <h2 className="page-heading">
        <User className="w-5 h-5 text-accent" /> Profil
      </h2>

      <div className="surface p-4 flex items-center justify-between">
        <div>
          <p className="font-medium text-foreground">Mavzu</p>
          <p className="text-xs text-muted mt-0.5">
            {isDark ? 'Qorong\'u rejim' : 'Yorug\' rejim'}
          </p>
        </div>
        <button
          type="button"
          onClick={toggleTheme}
          className={`relative w-12 h-7 rounded-full transition-colors ${
            isDark ? 'bg-accent' : 'bg-card-muted border border-border'
          }`}
          aria-label="Tema o'zgartirish"
        >
          <span
            className={`absolute top-0.5 w-6 h-6 bg-card rounded-full shadow-soft transition-transform flex items-center justify-center ${
              isDark ? 'translate-x-5' : 'translate-x-0.5'
            }`}
          >
            {isDark ? (
              <Moon className="w-3.5 h-3.5 text-accent" />
            ) : (
              <Sun className="w-3.5 h-3.5 text-warning" />
            )}
          </span>
        </button>
      </div>

      {isLoggedIn && (
        <div className="rounded-2xl border border-success/20 bg-success-soft px-4 py-3 text-sm text-success">
          Akkountga kirgansiz (mock)
        </div>
      )}

      <Link
        to="/profile/orders"
        className="surface p-4 flex items-center justify-between hover:border-accent/30 transition-colors group"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-accent-soft text-accent">
            <Package className="w-5 h-5" />
          </div>
          <div>
            <p className="font-medium text-foreground">Buyurtmalarim</p>
            <p className="text-xs text-muted mt-0.5">
              {orderCount > 0 ? `${orderCount} ta buyurtma` : 'Buyurtmalar yo\'q'}
            </p>
          </div>
        </div>
        <ChevronRight className="w-5 h-5 text-muted group-hover:text-accent transition-colors" />
      </Link>

      <section className="space-y-2">
        <button
          type="button"
          onClick={() => setAboutOpen(!aboutOpen)}
          className="surface w-full p-4 text-left font-medium text-foreground flex justify-between items-center hover:border-accent/30 transition-colors"
        >
          Ilova haqida
          {aboutOpen ? <ChevronUp className="w-5 h-5 text-muted" /> : <ChevronDown className="w-5 h-5 text-muted" />}
        </button>
        {aboutOpen && (
          <div className="surface-muted p-4 text-sm text-muted leading-relaxed space-y-3">
            <AppLogo size="lg" className="justify-center" />
            <p>
              <span className="text-foreground font-medium">ingame</span> — noutbuklar va
              aksessuarlar uchun mobil do'kon. Barcha ma'lumotlar demo (mock) rejimida ishlaydi.
            </p>
          </div>
        )}

        <button
          type="button"
          onClick={() => setTermsOpen(!termsOpen)}
          className="surface w-full p-4 text-left font-medium text-foreground flex justify-between items-center hover:border-accent/30 transition-colors"
        >
          <span className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-muted" /> Foydalanuvchi qoidalari
          </span>
          {termsOpen ? <ChevronUp className="w-5 h-5 text-muted" /> : <ChevronDown className="w-5 h-5 text-muted" />}
        </button>
        {termsOpen && (
          <div className="surface-muted p-4 text-sm text-muted space-y-2 leading-relaxed">
            <p>1. Saytdan foydalanish bepul va autentifikatsiyasiz.</p>
            <p>2. Buyurtmalar mock rejimda qabul qilinadi.</p>
            <p>3. Mahsulot narxlari va mavjudligi demo ma'lumotlardir.</p>
            <p>4. Shaxsiy ma'lumotlaringiz saqlanmaydi.</p>
          </div>
        )}
      </section>

      {!isLoggedIn && (
        <button
          type="button"
          onClick={() => setIsLoggedIn(true)}
          className="w-full py-3 btn-primary text-sm font-semibold"
        >
          Akkountga kirish (mock)
        </button>
      )}

      <button
        type="button"
        onClick={handleLogout}
        className="w-full py-3 rounded-xl bg-danger-soft text-danger font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
      >
        <LogOut className="w-5 h-5" /> Profildan chiqish
      </button>
    </div>
  );
}
