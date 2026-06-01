import { Link } from 'react-router-dom';
import { ArrowLeft, Package } from 'lucide-react';
import { mockOrders } from '../data/orders';

function statusClass(status) {
  if (status === 'Yetkazildi') return 'badge-success';
  if (status === 'Bekor qilindi') return 'text-xs font-medium text-danger bg-danger-soft px-2 py-0.5 rounded-full';
  return 'badge-warning';
}

export default function Orders() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <Link to="/profile" className="btn-ghost p-2" aria-label="Profilga qaytish">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h2 className="page-heading">
          <Package className="w-5 h-5 text-accent" /> Buyurtmalarim
        </h2>
      </div>

      <p className="text-sm text-muted px-1">Jami {mockOrders.length} ta buyurtma</p>

      {mockOrders.length === 0 ? (
        <div className="surface-muted text-center py-12">
          <Package className="w-10 h-10 text-muted mx-auto mb-3 opacity-50" />
          <p className="text-muted">Hali buyurtmalar yo'q</p>
          <Link to="/" className="inline-block mt-4 text-sm text-accent hover:underline">
            Xarid qilishni boshlash
          </Link>
        </div>
      ) : (
        <div className="space-y-2.5">
          {mockOrders.map((order) => (
            <div key={order.id} className="surface p-4">
              <div className="flex justify-between items-start gap-3">
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-muted mb-0.5">#{order.id}</p>
                  <p className="font-medium text-foreground">{order.productName}</p>
                  <p className="text-xs text-muted mt-1">{order.date}</p>
                </div>
                <span className={`flex-shrink-0 ${statusClass(order.status)}`}>{order.status}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
