import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { getCategoryBySlug, getProductsForCategory } from '../data/categories';

export default function CategoryProducts() {
  const { slug } = useParams();
  const { addToCart } = useCart();

  const category = getCategoryBySlug(slug);
  const { products, productType, title } = getProductsForCategory(slug);

  const handleAdd = (product, type) => {
    addToCart(product, type);
  };

  if (!category) {
    return (
      <div className="text-center py-12">
        <p className="text-muted mb-4">Kategoriya topilmadi</p>
        <Link to="/" className="text-accent text-sm hover:underline">
          Bosh sahifaga
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <Link to="/" className="btn-ghost p-2" aria-label="Bosh sahifa">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h2 className="page-heading">{title}</h2>
      </div>

      <p className="text-sm text-muted px-1">{products.length} ta mahsulot</p>

      {products.length === 0 ? (
        <div className="surface-muted text-center py-12">
          <p className="text-muted text-sm">Bu kategoriyada hozircha mahsulot yo'q</p>
          <Link to="/" className="inline-block mt-3 text-sm text-accent hover:underline">
            Bosh sahifaga qaytish
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2.5">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              type={productType}
              onAddToCart={handleAdd}
            />
          ))}
        </div>
      )}
    </div>
  );
}
