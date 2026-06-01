import { useMemo } from 'react';
import { Sparkles, TrendingUp, Tag, Crown } from 'lucide-react';
import CategoryGrid from '../components/CategoryGrid';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { computers } from '../data/computers';

export default function Home() {
  const { addToCart } = useCart();

  const newProducts = useMemo(() => computers.filter((c) => c.isNew), []);
  const trendingProducts = useMemo(() => computers.filter((c) => c.isTrending), []);
  const expensiveProducts = useMemo(
    () => [...computers].sort((a, b) => b.price - a.price).slice(0, 4),
    []
  );
  const cheapestProducts = useMemo(
    () => [...computers].sort((a, b) => a.price - b.price).slice(0, 4),
    []
  );

  const handleAdd = (product, type) => {
    addToCart(product, type);
  };

  return (
    <div className="space-y-7">
      <CategoryGrid />

      <section>
        <h2 className="section-heading mb-3">
          <Crown className="w-4 h-4 text-accent" /> Eng qimmat
        </h2>
        <div className="flex gap-2.5 overflow-x-auto scrollbar-hide pb-1 -mx-1 px-1">
          {expensiveProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              type="computer"
              layout="horizontal"
              badge="Premium"
              onAddToCart={handleAdd}
            />
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-heading mb-3">
          <Sparkles className="w-4 h-4 text-accent" /> Yangi kelganlar
        </h2>
        <div className="flex gap-2.5 overflow-x-auto scrollbar-hide pb-1 -mx-1 px-1">
          {newProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              type="computer"
              layout="horizontal"
              onAddToCart={handleAdd}
            />
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-heading mb-3">
          <TrendingUp className="w-4 h-4 text-accent" /> Trend mahsulotlar
        </h2>
        <div className="flex gap-2.5 overflow-x-auto scrollbar-hide pb-1 -mx-1 px-1">
          {trendingProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              type="computer"
              layout="horizontal"
              badge="Trend"
              onAddToCart={handleAdd}
            />
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-heading mb-3">
          <Tag className="w-4 h-4 text-accent" /> Arzon noutbuklar
        </h2>
        <div className="flex gap-2.5 overflow-x-auto scrollbar-hide pb-1 -mx-1 px-1">
          {cheapestProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              type="computer"
              layout="horizontal"
              badge="Arzon"
              onAddToCart={handleAdd}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
