import { useMemo, useState } from 'react';
import { Monitor } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { ComputerFilters } from '../components/SearchFilter';
import { useCart } from '../context/CartContext';
import { computers } from '../data/computers';

const priceRange = {
  min: Math.min(...computers.map((c) => c.price)),
  max: Math.max(...computers.map((c) => c.price)),
};

export default function Computers() {
  const [search, setSearch] = useState('');
  const [minPrice, setMinPrice] = useState(priceRange.min);
  const [maxPrice, setMaxPrice] = useState(priceRange.max);
  const [brand, setBrand] = useState('');
  const { addToCart } = useCart();

  const filtered = useMemo(() => {
    return computers.filter((c) => {
      const matchSearch = c.name.toLowerCase().includes(search.toLowerCase());
      const matchPrice = c.price >= minPrice && c.price <= maxPrice;
      const matchBrand = !brand || c.brand === brand;
      return matchSearch && matchPrice && matchBrand;
    });
  }, [search, minPrice, maxPrice, brand]);

  const handleAdd = (product, type) => {
    addToCart(product, type);
  };

  return (
    <div>
      <h2 className="page-heading mb-4">
        <Monitor className="w-5 h-5 text-accent" /> Kompyuterlar
      </h2>
      <ComputerFilters
        search={search}
        setSearch={setSearch}
        minPrice={minPrice}
        setMinPrice={setMinPrice}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
        brand={brand}
        setBrand={setBrand}
        priceRange={priceRange}
      />
      {filtered.length === 0 ? (
        <p className="text-center text-muted py-8 text-sm">Mahsulot topilmadi</p>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              type="computer"
              onAddToCart={handleAdd}
            />
          ))}
        </div>
      )}
    </div>
  );
}
