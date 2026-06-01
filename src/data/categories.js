import { accessories } from './accessories';
import { computers } from './computers';

export const homeCategories = [
  {
    slug: 'monitor',
    label: 'Monitor',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d663f?w=300&h=200&fit=crop',
    filter: { type: 'accessory', category: 'monitor' },
  },
  {
    slug: 'stol',
    label: 'Stollar',
    image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=300&h=200&fit=crop',
    filter: { type: 'accessory', category: 'desk' },
  },
  {
    slug: 'kreslo',
    label: 'Kreslolar',
    image: 'https://images.unsplash.com/photo-1598550476439-6847095ccee6?w=300&h=200&fit=crop',
    filter: { type: 'accessory', category: 'chair' },
  },
  {
    slug: 'klaviatura',
    label: 'Klaviatura',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&h=200&fit=crop',
    filter: { type: 'accessory', category: 'keyboard' },
  },
  {
    slug: 'korpus',
    label: 'Korpuslar',
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9b9?w=300&h=200&fit=crop',
    filter: { type: 'accessory', category: 'case' },
  },
  {
    slug: 'naushnik',
    label: 'Naushnik',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=200&fit=crop',
    filter: { type: 'accessory', category: 'headphones' },
  },
  {
    slug: 'sichqoncha',
    label: 'Sichqoncha',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=200&fit=crop',
    filter: { type: 'accessory', category: 'mouse' },
  },
  {
    slug: 'noutbuk',
    label: 'Noutbuklar',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=200&fit=crop',
    filter: { type: 'computer' },
  },
];

export function getCategoryBySlug(slug) {
  return homeCategories.find((c) => c.slug === slug);
}

export function getProductsForCategory(slug) {
  const cat = getCategoryBySlug(slug);
  if (!cat) return { products: [], productType: 'computer', title: '' };

  const { filter } = cat;

  if (filter.type === 'computer') {
    return {
      products: computers,
      productType: 'computer',
      title: cat.label,
    };
  }

  if (filter.type === 'accessory') {
    const products = accessories.filter((a) => a.category === filter.category);
    return {
      products,
      productType: 'accessory',
      title: cat.label,
    };
  }

  return { products: [], productType: 'accessory', title: cat.label };
}
