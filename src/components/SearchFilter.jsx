import { useState } from 'react';
import { Search, SlidersHorizontal, X, Star, Flame } from 'lucide-react';
import { BRANDS } from '../data/computers';
import { ACCESSORY_BRANDS } from '../data/accessories';

function formatShortPrice(value) {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)} mln`;
  if (value >= 1000) return `${Math.round(value / 1000)} ming`;
  return value.toLocaleString();
}

function BrandChips({ brands, selected, onSelect }) {
  return (
    <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-0.5 -mx-1 px-1">
      <button
        type="button"
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => onSelect('')}
        className={selected === '' ? 'chip-active' : 'chip-inactive'}
      >
        Barchasi
      </button>
      {brands.map((b) => (
        <button
          key={b}
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => onSelect(b)}
          className={selected === b ? 'chip-active' : 'chip-inactive'}
        >
          {b}
        </button>
      ))}
    </div>
  );
}

function FilterPanel({ open, onClose, children }) {
  if (!open) return null;
  return (
    <div className="surface p-4 space-y-4 animate-[fadeInUp_0.2s_ease-out]">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-foreground">Filtr</span>
        <button type="button" onClick={onClose} className="btn-ghost p-1.5" aria-label="Yopish">
          <X className="w-4 h-4" />
        </button>
      </div>
      {children}
    </div>
  );
}

function SearchBar({ value, onChange, onFocus, onBlur, placeholder }) {
  return (
    <div className="relative flex-1">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none" />
      <input
        type="text"
        value={value}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        placeholder={placeholder}
        className="input-field pl-9 py-2.5"
      />
    </div>
  );
}

function FilterToggleButton({ active, count, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative flex-shrink-0 p-2.5 rounded-xl border transition-colors ${
        active
          ? 'bg-accent border-accent text-accent-foreground'
          : 'bg-card border-border text-muted hover:text-foreground hover:border-accent/30'
      }`}
      aria-label="Filtr"
    >
      <SlidersHorizontal className="w-5 h-5" />
      {count > 0 && !active && (
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-success text-[10px] font-bold rounded-full flex items-center justify-center text-white">
          {count}
        </span>
      )}
    </button>
  );
}

export function ComputerFilters({
  search,
  setSearch,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  brand,
  setBrand,
  priceRange,
}) {
  const [searchFocused, setSearchFocused] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const showBrands = searchFocused || search.length > 0 || brand !== '';

  const activeFilterCount =
    (brand ? 1 : 0) + (minPrice !== priceRange.min || maxPrice !== priceRange.max ? 1 : 0);

  const resetFilters = () => {
    setMinPrice(priceRange.min);
    setMaxPrice(priceRange.max);
    setBrand('');
  };

  return (
    <div className="space-y-3 mb-5">
      <div className="flex gap-2">
        <SearchBar
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setTimeout(() => setSearchFocused(false), 150)}
          placeholder="Qidirish..."
        />
        <FilterToggleButton
          active={filtersOpen || activeFilterCount > 0}
          count={activeFilterCount}
          onClick={() => setFiltersOpen((v) => !v)}
        />
      </div>

      {showBrands && (
        <div className="space-y-1.5">
          <p className="text-xs text-muted px-1">Brend</p>
          <BrandChips brands={BRANDS} selected={brand} onSelect={setBrand} />
        </div>
      )}

      <FilterPanel open={filtersOpen} onClose={() => setFiltersOpen(false)}>
        <PriceSliders
          minPrice={minPrice}
          maxPrice={maxPrice}
          setMinPrice={setMinPrice}
          setMaxPrice={setMaxPrice}
          priceRange={priceRange}
          step={100000}
        />
        <div>
          <p className="text-xs text-muted mb-2">Brend</p>
          <BrandChips brands={BRANDS} selected={brand} onSelect={setBrand} />
        </div>
        <button type="button" onClick={resetFilters} className="w-full py-2 text-xs text-muted border border-border rounded-xl hover:bg-card-muted transition-colors">
          Tozalash
        </button>
      </FilterPanel>
    </div>
  );
}

function PriceSliders({ minPrice, maxPrice, setMinPrice, setMaxPrice, priceRange, step }) {
  return (
    <>
      <div>
        <div className="flex justify-between text-xs text-muted mb-2">
          <span>Min narx</span>
          <span className="text-price">{formatShortPrice(minPrice)}</span>
        </div>
        <input
          type="range"
          min={priceRange.min}
          max={priceRange.max}
          step={step}
          value={minPrice}
          onChange={(e) => {
            const val = Number(e.target.value);
            setMinPrice(val);
            if (val > maxPrice) setMaxPrice(val);
          }}
          className="w-full accent-range h-1"
        />
      </div>
      <div>
        <div className="flex justify-between text-xs text-muted mb-2">
          <span>Max narx</span>
          <span className="text-price">{formatShortPrice(maxPrice)}</span>
        </div>
        <input
          type="range"
          min={priceRange.min}
          max={priceRange.max}
          step={step}
          value={maxPrice}
          onChange={(e) => {
            const val = Number(e.target.value);
            setMaxPrice(val);
            if (val < minPrice) setMinPrice(val);
          }}
          className="w-full accent-range h-1"
        />
      </div>
    </>
  );
}

export function AccessoryFilters({
  search,
  setSearch,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  brand,
  setBrand,
  priceRange,
  minRating,
  setMinRating,
  bestSeller,
  setBestSeller,
}) {
  const [searchFocused, setSearchFocused] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const showBrands = searchFocused || search.length > 0 || brand !== '';

  const activeFilterCount =
    (brand ? 1 : 0) +
    (minPrice !== priceRange.min || maxPrice !== priceRange.max ? 1 : 0) +
    (minRating > 0 ? 1 : 0) +
    (bestSeller ? 1 : 0);

  const resetFilters = () => {
    setMinPrice(priceRange.min);
    setMaxPrice(priceRange.max);
    setBrand('');
    setMinRating(0);
    setBestSeller(false);
  };

  return (
    <div className="space-y-3 mb-5">
      <div className="flex gap-2">
        <SearchBar
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setTimeout(() => setSearchFocused(false), 150)}
          placeholder="Qidirish..."
        />
        <FilterToggleButton
          active={filtersOpen || activeFilterCount > 0}
          count={activeFilterCount}
          onClick={() => setFiltersOpen((v) => !v)}
        />
      </div>

      {showBrands && (
        <div className="space-y-1.5">
          <p className="text-xs text-muted px-1">Brend</p>
          <BrandChips brands={ACCESSORY_BRANDS} selected={brand} onSelect={setBrand} />
        </div>
      )}

      <FilterPanel open={filtersOpen} onClose={() => setFiltersOpen(false)}>
        <PriceSliders
          minPrice={minPrice}
          maxPrice={maxPrice}
          setMinPrice={setMinPrice}
          setMaxPrice={setMaxPrice}
          priceRange={priceRange}
          step={10000}
        />
        <div>
          <p className="text-xs text-muted mb-2">Brend</p>
          <BrandChips brands={ACCESSORY_BRANDS} selected={brand} onSelect={setBrand} />
        </div>
        <div>
          <p className="text-xs text-muted mb-2 flex items-center gap-1">
            <Star className="w-3.5 h-3.5 text-warning" /> Reyting
          </p>
          <div className="flex flex-wrap gap-2">
            {[0, 1, 2, 3, 4, 5].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setMinRating(r)}
                className={minRating === r ? 'chip-active' : 'chip-inactive'}
              >
                {r === 0 ? 'Barchasi' : `${r}+`}
              </button>
            ))}
          </div>
        </div>
        <label className="flex items-center gap-3 cursor-pointer p-3 rounded-xl surface-muted">
          <input
            type="checkbox"
            checked={bestSeller}
            onChange={(e) => setBestSeller(e.target.checked)}
            className="w-4 h-4 accent-accent rounded"
          />
          <span className="text-sm text-foreground flex items-center gap-2">
            <Flame className="w-4 h-4 text-accent" /> Eng ko'p sotilgan
          </span>
        </label>
        <button type="button" onClick={resetFilters} className="w-full py-2 text-xs text-muted border border-border rounded-xl hover:bg-card-muted transition-colors">
          Tozalash
        </button>
      </FilterPanel>
    </div>
  );
}
