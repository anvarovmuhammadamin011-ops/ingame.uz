import { Star } from 'lucide-react';

export default function StarRating({ rating, size = 'sm', interactive = false, onRate }) {
  const sizeClass = size === 'lg' ? 'w-6 h-6' : size === 'md' ? 'w-5 h-5' : 'w-4 h-4';

  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={!interactive}
          onClick={() => interactive && onRate?.(star)}
          className={`${interactive ? 'cursor-pointer hover:scale-105 transition-transform' : 'cursor-default'} ${
            star <= Math.round(rating) ? 'text-warning' : 'text-border'
          }`}
        >
          <Star className={sizeClass} fill={star <= Math.round(rating) ? 'currentColor' : 'none'} />
        </button>
      ))}
    </div>
  );
}
