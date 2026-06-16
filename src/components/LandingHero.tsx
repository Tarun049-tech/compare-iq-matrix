import { useState, useRef, useEffect } from 'react';
import { CategoryIcon } from './Icon';
import { CATEGORIES_WITH_METADATA, products } from '../data/products';
import { Product } from '../types';

interface LandingHeroProps {
  onSelectCategory: (categoryName: string) => void;
  selectedCategoryName: string;
  onSelectProductsForComparison: (selected: Product[]) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onAddToCompare: (product: Product) => void;
  comparisonQueue: Product[];
}

export function LandingHero({
  onSelectCategory,
  selectedCategoryName,
  onSelectProductsForComparison,
  searchQuery,
  setSearchQuery,
  onAddToCompare,
  comparisonQueue
}: LandingHeroProps) {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const suggestionRef = useRef<HTMLDivElement>(null);

  // Close suggestions if clicked outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (suggestionRef.current && !suggestionRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter products for suggestions based on query
  const filteredSuggestions = searchQuery.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  // Trending comparison chips definitions
  const trendingComparisons = [
    {
      title: "iPhone 16 Pro vs S25 Ultra",
      ids: [1, 2],
    },
    {
      title: "Sony XM5 vs QC Ultra",
      ids: [8, 9],
    },
    {
      title: "LG OLED C4 vs QN90D",
      ids: [6, 7],
    },
    {
      title: "MacBook Air M3 vs Dell XPS",
      ids: [4, 5],
    }
  ];

  const handleTrendingClick = (productIds: number[]) => {
    const selectedProducts = products.filter((p) => productIds.includes(p.id));
    if (selectedProducts.length > 0) {
      onSelectProductsForComparison(selectedProducts);
    }
  };

  return (
    <div className="relative overflow-hidden bg-slate-50 dark:bg-slate-950 px-4 py-16 sm:px-6 lg:px-8 border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
      
      {/* Absolute Decorative Background Elements */}
      <div className="absolute top-0 left-1/2 -z-10 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[100px]" />
      <div className="absolute top-1/4 right-0 -z-10 h-[250px] w-[250px] rounded-full bg-emerald-500/5 blur-[80px]" />
      
      <div className="mx-auto max-w-4xl text-center">
        {/* Banner Badge */}
        <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 dark:bg-indigo-900/40 border border-indigo-200/50 dark:border-indigo-800/40 px-3.5 py-1 text-xs font-semibold text-indigo-700 dark:text-indigo-300 mb-6">
          <CategoryIcon name="Sparkles" size={12} className="stroke-2 text-indigo-600 dark:text-indigo-400" />
          <span>New AI Score System 4.0 in action</span>
        </div>

        {/* Headings */}
        <h1 className="font-sans text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-6xl">
          Compare<span className="text-indigo-600">IQ</span>
        </h1>
        <p className="mt-3 text-lg font-medium text-slate-600 dark:text-slate-400 sm:text-2xl font-sans tracking-tight">
          Compare Smarter. Decide Faster.
        </p>
        <p className="mx-auto mt-2 max-w-lg text-sm text-slate-500 dark:text-slate-400">
          Make data-driven purchases using our aggregated multi-dimensional AI Score derived from review volume, brand sentiment metrics, and cost-to-feature value ratios.
        </p>

        {/* Large Central Search Input with Auto-Suggestions */}
        <div ref={suggestionRef} className="mx-auto mt-8 max-w-xl relative">
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 dark:text-slate-500">
              <CategoryIcon name="Search" size={20} className="stroke-2" />
            </div>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              placeholder="Search dual-brand reviews, laptops, gaming gear..."
              className="w-full rounded-2xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-5 py-4 pl-12 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 shadow-xl focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all text-base font-medium"
              id="hero-suggest-search"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <CategoryIcon name="X" size={16} />
              </button>
            )}
          </div>

          {/* Autocomplete Suggestions Box */}
          {showSuggestions && filteredSuggestions.length > 0 && (
            <div className="absolute left-0 right-0 mt-2 z-50 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2 shadow-2xl text-left max-h-80 overflow-y-auto">
              <div className="px-3 py-1.5 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-850">
                Products Match Suggestions ({filteredSuggestions.length})
              </div>
              {filteredSuggestions.map((product) => {
                const inQueue = comparisonQueue.some((p) => p.id === product.id);
                return (
                  <div
                    key={product.id}
                    className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-150 group"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="h-10 w-10 rounded-lg object-cover bg-slate-100 border border-slate-200/60 dark:border-slate-700/60"
                      />
                      <div className="text-sm">
                        <span className="font-semibold text-slate-900 dark:text-white font-sans block leading-tight">
                          {product.name}
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                          {product.brand} • {product.category}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400 font-mono">
                        ₹{product.price ? product.price.toLocaleString('en-IN') : 'N/A'}
                      </span>
                      <button
                        onClick={() => {
                          onAddToCompare(product);
                          setShowSuggestions(false);
                        }}
                        disabled={inQueue}
                        className={`text-xs font-semibold px-3 py-1.5 rounded-lg border flex items-center gap-1 focus:outline-none transition-all ${
                          inQueue
                            ? 'bg-slate-100 border-slate-200 text-slate-400 dark:bg-slate-800 dark:border-slate-700 cursor-default'
                            : 'bg-indigo-50 border-indigo-200/40 text-indigo-600 hover:bg-indigo-600 hover:text-white dark:bg-indigo-950/40 dark:border-indigo-800/40 dark:text-indigo-400'
                        }`}
                      >
                        <CategoryIcon name={inQueue ? "Check" : "Plus"} size={12} className="stroke-2" />
                        <span>{inQueue ? 'Added' : 'Compare'}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Trending Comparatives section */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-1 font-semibold">
            <CategoryIcon name="TrendingUp" size={14} className="text-indigo-600 dark:text-indigo-400 stroke-2" />
            <span>Trending comparisons:</span>
          </div>
          {trendingComparisons.map((item, index) => (
            <button
              key={index}
              onClick={() => handleTrendingClick(item.ids)}
              className="rounded-full bg-white dark:bg-slate-900 hover:bg-indigo-50 dark:hover:bg-indigo-950 hover:text-indigo-700 dark:hover:text-indigo-300 border border-slate-200 dark:border-slate-800 px-3 py-1.5 font-medium text-slate-700 dark:text-slate-300 focus:outline-none cursor-pointer transition-all duration-150 active:scale-95 shadow-sm"
              id={`trending-item-${index}`}
            >
              {item.title}
            </button>
          ))}
        </div>
      </div>

      {/* 18-Category Horizontal / Grid Quick Picker */}
      <div className="mx-auto max-w-7xl mt-14">
        <div className="text-center md:text-left md:px-4 mb-4">
          <h2 className="text-xs font-bold tracking-widest text-slate-400 dark:text-slate-500 uppercase font-mono">
            Browse Product Ecosystems ({CATEGORIES_WITH_METADATA.length})
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 lg:grid-cols-9 gap-3 px-4">
          {CATEGORIES_WITH_METADATA.map((cat) => {
            const isActive = selectedCategoryName === cat.name;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.name)}
                className={`flex flex-col items-center justify-center p-3.5 rounded-2xl border transition-all duration-250 text-center select-none cursor-pointer focus:outline-none relative group ${
                  isActive
                    ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 dark:border-indigo-500 ring-2 ring-indigo-600/10'
                    : 'border-slate-200 hover:border-indigo-500 dark:border-slate-800 bg-white dark:bg-slate-900/40 hover:bg-slate-50/50 dark:hover:bg-slate-850'
                }`}
                id={`cat-btn-${cat.id}`}
              >
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl mb-2.5 transition-all duration-200 ${
                    isActive
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-50 dark:bg-slate-800 group-hover:bg-indigo-50 dark:group-hover:bg-slate-750 text-slate-600 dark:text-slate-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400'
                  }`}
                >
                  <CategoryIcon name={cat.icon} size={20} className="stroke-2" />
                </div>
                <span
                  className={`text-[11px] font-bold tracking-tight font-sans line-clamp-2 leading-snug break-words hyphens-auto ${
                    isActive
                      ? 'text-indigo-900 dark:text-indigo-200 font-extrabold'
                      : 'text-slate-700 dark:text-slate-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400'
                  }`}
                >
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
