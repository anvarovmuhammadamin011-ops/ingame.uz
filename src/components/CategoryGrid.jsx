import { Link } from 'react-router-dom';
import { homeCategories } from '../data/categories';

export default function CategoryGrid() {
  return (
    <section>
      <h2 className="section-heading mb-3">Kategoriyalar</h2>
      <div className="grid grid-cols-2 gap-2.5">
        {homeCategories.map((cat) => (
          <Link
            key={cat.slug}
            to={`/kategoriya/${cat.slug}`}
            className="surface flex flex-col items-center p-3 hover:border-accent/40 transition-colors group"
          >
            <div className="w-full aspect-[4/3] rounded-xl overflow-hidden bg-card-muted mb-2">
              <img
                src={cat.image}
                alt={cat.label}
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
            <span className="text-sm font-medium text-foreground text-center">{cat.label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
