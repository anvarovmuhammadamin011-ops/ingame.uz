import { useMemo, useState } from 'react';
import { Mouse } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { AccessoryFilters } from '../components/SearchFilter';
import { useCart } from '../context/CartContext';
import { accessories } from '../data/accessories';

const priceRange = {
  min: Math.min(...accessories.map((a) => a.price)),
  max: Math.max(...accessories.map((a) => a.price)),
};

export default function Accessories() {
  const [search, setSearch] = useState('');
  const [minPrice, setMinPrice] = useState(priceRange.min);
  const [maxPrice, setMaxPrice] = useState(priceRange.max);
  const [brand, setBrand] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [bestSeller, setBestSeller] = useState(false);
  const { addToCart } = useCart();

  const filtered = useMemo(() => {
    let result = accessories.filter((a) => {
      const matchSearch = a.name.toLowerCase().includes(search.toLowerCase());
      const matchPrice = a.price >= minPrice && a.price <= maxPrice;
      const matchBrand = !brand || a.brand === brand;
      return matchSearch && matchPrice && matchBrand;
    });
    if (minRating > 0) {
      result = result.filter((a) => a.rating >= minRating);
    }
    if (bestSeller) {
      const threshold = 200;
      result = result.filter((a) => a.soldCount >= threshold);
    }
    return result;
  }, [search, minPrice, maxPrice, brand, minRating, bestSeller]);

  const handleAdd = (product, type) => {
    addToCart(product, type);
  };

  return (
    <div>
      <h2 className="page-heading mb-4">
        <Mouse className="w-5 h-5 text-accent" /> Aksessuarlar
      </h2>
      <AccessoryFilters
        search={search}
        setSearch={setSearch}
        minPrice={minPrice}
        setMinPrice={setMinPrice}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
        brand={brand}
        setBrand={setBrand}
        priceRange={priceRange}
        minRating={minRating}
        setMinRating={setMinRating}
        bestSeller={bestSeller}
        setBestSeller={setBestSeller}
      />
      {filtered.length === 0 ? (
        <p className="text-center text-muted py-8 text-sm">Mahsulot topilmadi</p>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              type="accessory"
              onAddToCart={handleAdd}
            />
          ))}
        </div>
      )}
    </div>
  );
}
