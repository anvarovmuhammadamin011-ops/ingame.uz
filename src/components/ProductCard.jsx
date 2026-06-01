import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Check } from 'lucide-react';
import { formatPrice } from '../utils/formatPrice';
import StarRating from './StarRating';

export default function ProductCard({
  product,
  type = 'computer',
  badge,
  onAddToCart,
  layout = 'grid',
}) {
  const [added, setAdded] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleAdd = () => {
    onAddToCart(product, type);
    setAdded(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setAdded(false), 5000);
  };

  const detailPath =
    type === 'computer' ? `/computers/${product.id}` : `/accessories/${product.id}`;

  const cardClass =
    layout === 'horizontal'
      ? 'flex-shrink-0 w-40 surface overflow-hidden'
      : 'surface overflow-hidden flex flex-col';

  return (
    <div className={cardClass}>
      <Link to={detailPath}>
        <img
          src={product.images[0]}
          alt={product.name}
          className={`w-full object-cover ${layout === 'horizontal' ? 'h-24' : 'h-32'}`}
        />
      </Link>
      <div className="p-3">
        {badge && (
          <span
            className={
              badge.includes('Arzon')
                ? 'badge-success mb-1.5 inline-block'
                : badge.includes('Premium')
                  ? 'text-xs font-medium text-warning bg-warning-soft px-2 py-0.5 rounded-full mb-1.5 inline-block'
                  : 'badge-accent mb-1.5 inline-block'
            }
          >
            {badge.replace(/^[^\s]+\s/, '')}
          </span>
        )}
        <Link to={detailPath}>
          <h3 className="text-sm font-medium text-foreground line-clamp-2 hover:text-accent transition-colors">
            {product.name}
          </h3>
        </Link>
        {type === 'accessory' && product.rating != null && (
          <div className="flex items-center gap-1 mt-1">
            <StarRating rating={product.rating} />
            <span className="text-xs text-muted">({product.rating})</span>
          </div>
        )}
        <p className={`text-price ${layout === 'horizontal' ? 'text-sm mt-1' : 'mt-2'}`}>
          {formatPrice(product.price)}
        </p>
        <button
          type="button"
          onClick={handleAdd}
          disabled={added}
          className={`mt-2 w-full rounded-xl font-medium flex items-center justify-center gap-1 transition-opacity ${
            layout === 'horizontal' ? 'py-1.5 text-xs' : 'py-2 text-sm'
          } ${added ? 'btn-success cursor-default' : 'btn-primary'}`}
        >
          {added ? (
            <>
              <Check className="w-3.5 h-3.5" /> Savatga solindi
            </>
          ) : (
            <>
              <ShoppingCart className="w-3.5 h-3.5" /> Savatga
            </>
          )}
        </button>
      </div>
    </div>
  );
}
