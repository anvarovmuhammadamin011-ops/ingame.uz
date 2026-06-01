import { useMemo, useState, useEffect, useRef } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ShoppingCart, Star, Check } from 'lucide-react';
import StarRating from '../components/StarRating';
import { useCart } from '../context/CartContext';
import { accessories } from '../data/accessories';
import { computers } from '../data/computers';
import { formatPrice } from '../utils/formatPrice';

export default function ProductDetail() {
  const { id } = useParams();
  const location = useLocation();
  const isAccessory = location.pathname.includes('/accessories');
  const type = isAccessory ? 'accessory' : 'computer';

  const product = useMemo(() => {
    const list = isAccessory ? accessories : computers;
    return list.find((p) => p.id === Number(id));
  }, [id, isAccessory]);

  const [activeImage, setActiveImage] = useState(0);
  const [reviews, setReviews] = useState(() => product?.reviews ?? []);
  const [newRating, setNewRating] = useState(0);
  const [newComment, setNewComment] = useState('');
  const [added, setAdded] = useState(false);
  const [reviewSent, setReviewSent] = useState(false);
  const addedTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (addedTimerRef.current) clearTimeout(addedTimerRef.current);
    };
  }, []);

  const { addToCart } = useCart();

  if (!product) {
    return (
      <div className="text-center py-12">
        <p className="text-muted mb-4">Mahsulot topilmadi</p>
        <Link to={isAccessory ? '/accessories' : '/computers'} className="text-accent text-sm hover:underline">
          Orqaga qaytish
        </Link>
      </div>
    );
  }

  const avgRating =
    reviews.length > 0
      ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
      : product.rating ?? 0;

  const handleAdd = () => {
    addToCart(product, type);
    setAdded(true);
    if (addedTimerRef.current) clearTimeout(addedTimerRef.current);
    addedTimerRef.current = setTimeout(() => setAdded(false), 5000);
  };

  const handleReview = (e) => {
    e.preventDefault();
    if (!newRating || !newComment.trim()) return;
    const review = {
      user: 'Siz',
      rating: newRating,
      comment: newComment.trim(),
      date: new Date().toISOString().split('T')[0],
    };
    setReviews((prev) => [review, ...prev]);
    setNewRating(0);
    setNewComment('');
    setReviewSent(true);
    setTimeout(() => setReviewSent(false), 3000);
  };

  const backPath = isAccessory ? '/accessories' : '/computers';

  return (
    <div className="space-y-4">
      <Link to={backPath} className="text-sm text-accent hover:underline">
        ← Orqaga
      </Link>

      <div className="surface overflow-hidden p-0">
        <img
          src={product.images[activeImage]}
          alt={product.name}
          className="w-full h-52 object-cover"
        />
        {product.images.length > 1 && (
          <div className="flex gap-2 p-3 overflow-x-auto scrollbar-hide border-t border-border">
            {product.images.map((img, i) => (
              <button
                key={img}
                type="button"
                onClick={() => setActiveImage(i)}
                className={`flex-shrink-0 w-14 h-14 rounded-xl overflow-hidden border-2 transition-colors ${
                  activeImage === i ? 'border-accent' : 'border-transparent opacity-60'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div>
        <h1 className="text-lg font-semibold font-heading text-foreground">{product.name}</h1>
        {product.brand && <p className="text-sm text-muted mt-1">{product.brand}</p>}
        <p className="text-2xl text-price mt-2">{formatPrice(product.price)}</p>
      </div>

      {isAccessory && product.description && (
        <p className="text-sm text-muted leading-relaxed">{product.description}</p>
      )}

      {!isAccessory && product.specs && (
        <div className="surface p-4">
          <h2 className="font-semibold font-heading mb-3 text-foreground text-sm">Xususiyatlar</h2>
          <dl className="space-y-2 text-sm">
            {Object.entries(product.specs).map(([key, value]) => (
              <div key={key} className="flex justify-between border-b border-border pb-2 last:border-0">
                <dt className="text-muted capitalize">{key}</dt>
                <dd className="font-medium text-right text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      <button
        type="button"
        onClick={handleAdd}
        disabled={added}
        className={`w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 ${
          added ? 'btn-success cursor-default' : 'btn-primary'
        }`}
      >
        {added ? (
          <>
            <Check className="w-5 h-5" /> Savatga solindi
          </>
        ) : (
          <>
            <ShoppingCart className="w-5 h-5" /> Savatga solish
          </>
        )}
      </button>

      {isAccessory && (
        <div className="surface p-4 space-y-4">
          <div className="flex items-center gap-2 flex-wrap">
            <StarRating rating={avgRating} size="md" />
            <span className="font-medium text-foreground flex items-center gap-1 text-sm">
              <Star className="w-4 h-4 text-warning fill-warning" /> {avgRating.toFixed(1)}
            </span>
            <span className="text-sm text-muted">({reviews.length} sharh)</span>
          </div>

          <form onSubmit={handleReview} className="space-y-3 border-t border-border pt-4">
            <h3 className="font-semibold text-foreground text-sm">Sharh qoldirish</h3>
            <div>
              <p className="text-xs text-muted mb-1">Baho</p>
              <StarRating rating={newRating} size="lg" interactive onRate={setNewRating} />
            </div>
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Fikringiz..."
              rows={3}
              className="input-field resize-none"
            />
            {reviewSent && (
              <p className="text-sm text-success">Sharh qo'shildi</p>
            )}
            <button
              type="submit"
              disabled={!newRating || !newComment.trim()}
              className="w-full py-2 btn-primary text-sm disabled:opacity-50"
            >
              Yuborish
            </button>
          </form>

          {reviews.length > 0 && (
            <div className="space-y-2 border-t border-border pt-4">
              <h3 className="font-semibold text-foreground text-sm">Sharhlar</h3>
              {reviews.map((r, i) => (
                <div key={`${r.user}-${r.date}-${i}`} className="surface-muted p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-sm text-foreground">{r.user}</span>
                    <span className="text-xs text-muted">{r.date}</span>
                  </div>
                  <StarRating rating={r.rating} />
                  <p className="text-sm mt-1 text-muted">{r.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
