import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { LandingHero } from './components/LandingHero';
import { Sidebar } from './components/Sidebar';
import { ProductCard } from './components/ProductCard';
import { ComparisonView } from './components/ComparisonView';
import { LinkAnalyser } from './components/LinkAnalyser';
import { CategoryIcon } from './components/Icon';
import { products } from './data/products';
import { Product, FilterState } from './types';
import { calculateAIScore } from './utils/ai';

const INITIAL_FILTERS: FilterState = {
  searchQuery: '',
  selectedCategory: 'Smartphones & Tablets', // Default to Smartphones to show high-density beautiful cards immediately
  selectedSubCategories: [],
  priceRange: [0, 300000],
  selectedBrands: [],
  minAIScore: 0,
  sortBy: 'aiScore',
};

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'compare'>('home');
  const [comparisonQueue, setComparisonQueue] = useState<Product[]>([]);
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    // Read persisted preference
    const saved = localStorage.getItem('compareiq_theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [toastMessage, setToastMessage] = useState<string>('');

  // 1. Sync comparison queue from URL query parameters on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const compareParam = params.get('compare');
    if (compareParam) {
      const ids = compareParam.split(',').map((id) => parseInt(id, 10)).filter(Boolean);
      const preselected = products.filter((p) => ids.includes(p.id));
      if (preselected.length >= 2) {
        setComparisonQueue(preselected.slice(0, 4));
        setCurrentView('compare');
      }
    }
  }, []);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // 2. Add / Remove comparison helper functions
  const handleAddToCompare = (product: Product) => {
    if (comparisonQueue.some((p) => p.id === product.id)) {
      triggerToast(`${product.name} is already in comparison slot.`);
      return;
    }
    if (comparisonQueue.length >= 4) {
      triggerToast('CompareIQ supports comparing up to 4 products concurrently.');
      return;
    }
    const updated = [...comparisonQueue, product];
    setComparisonQueue(updated);
    triggerToast(`Added ${product.name} to comparison card.`);
  };

  const handleRemoveFromCompare = (product: Product) => {
    const updated = comparisonQueue.filter((p) => p.id !== product.id);
    setComparisonQueue(updated);
    triggerToast(`Removed ${product.name} from comparison card.`);
  };

  const handleResetCompare = () => {
    setComparisonQueue([]);
    triggerToast('Cleared comparison queue.');
  };

  const handleOpenComparisons = () => {
    if (comparisonQueue.length < 2) {
      triggerToast('Please select at least 2 products to compare.');
      return;
    }
    setCurrentView('compare');
  };

  const handleSelectCategory = (catName: string) => {
    setFilters({
      ...filters,
      selectedCategory: catName,
      selectedBrands: [], // Reset active brand checklists when swapping primary category
    });
    // Scroll to products listing container smoothly
    document.getElementById('browse-grid-anchor')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectProductsForComparison = (selected: Product[]) => {
    setComparisonQueue(selected.slice(0, 4));
    setCurrentView('compare');
    triggerToast(`Comparing ${selected.map((s) => s.name).join(' vs ')}`);
  };

  // 3. Product filtering logic
  const filteredProducts = products.filter((p) => {
    // Category check
    if (filters.selectedCategory && p.category !== filters.selectedCategory) {
      return false;
    }
    // Search query check
    if (filters.searchQuery) {
      const q = filters.searchQuery.toLowerCase().trim();
      const matches =
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.specs && Object.values(p.specs).some((specVal) => specVal.toLowerCase().includes(q)));
      if (!matches) return false;
    }
    // Price boundary check
    if (p.price < filters.priceRange[0] || p.price > filters.priceRange[1]) {
      return false;
    }
    // Brands match check
    if (filters.selectedBrands.length > 0 && !filters.selectedBrands.includes(p.brand)) {
      return false;
    }
    // AI Score slider check
    const aiScore = calculateAIScore(p);
    if (aiScore < filters.minAIScore) {
      return false;
    }
    return true;
  });

  // 4. Product sorting logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (filters.sortBy === 'aiScore') {
      return calculateAIScore(b) - calculateAIScore(a);
    }
    if (filters.sortBy === 'priceLowHigh') {
      return a.price - b.price;
    }
    if (filters.sortBy === 'priceHighLow') {
      return b.price - a.price;
    }
    if (filters.sortBy === 'mostReviewed') {
      return b.reviewCount - a.reviewCount;
    }
    return 0;
  });

  const handleClearFilters = () => {
    setFilters({
      ...INITIAL_FILTERS,
      selectedCategory: filters.selectedCategory, // Retain selected category
    });
    triggerToast('Reset all filters to default.');
  };

  const handleSetSearchQuery = (query: string) => {
    setFilters((prev) => ({ ...prev, searchQuery: query }));
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans antialiased text-slate-800 dark:text-slate-200 transition-colors duration-300">
      
      {/* Dynamic App Toasts feedback */}
      {toastMessage && (
        <div className="fixed bottom-6 left-6 z-50 rounded-2xl bg-slate-900 dark:bg-slate-800 border border-slate-750 dark:border-slate-700 text-white px-4 py-3 shadow-2xl flex items-center gap-2 font-medium text-xs sm:text-sm animate-bounce">
          <CategoryIcon name="Info" size={14} className="text-indigo-400 stroke-2" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* NAVBAR */}
      <Navbar
        comparisonQueue={comparisonQueue}
        onOpenCompare={handleOpenComparisons}
        onResetCompare={handleResetCompare}
        onNavigateHome={() => {
          setCurrentView('home');
          setFilters(INITIAL_FILTERS);
        }}
        searchQuery={filters.searchQuery}
        setSearchQuery={handleSetSearchQuery}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* MAIN VIEW CONTROLLER */}
      {currentView === 'home' ? (
        <main className="flex-1">
          {/* HERO REGION */}
          <LandingHero
            onSelectCategory={handleSelectCategory}
            selectedCategoryName={filters.selectedCategory}
            onSelectProductsForComparison={handleSelectProductsForComparison}
            searchQuery={filters.searchQuery}
            setSearchQuery={handleSetSearchQuery}
            onAddToCompare={handleAddToCompare}
            comparisonQueue={comparisonQueue}
          />

          {/* BROWSE PRODUCT CATALOG & FILTERS */}
          <div id="browse-grid-anchor" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            
            {/* Real-time Link URL Scraper & Price Analyser option */}
            <LinkAnalyser 
              onAddToCompare={handleAddToCompare} 
              comparisonQueueLength={comparisonQueue.length} 
            />

            <div className="flex flex-col lg:flex-row gap-8">
              
              {/* SIDEBAR FILTERS (Left on desktop) */}
              <Sidebar
                filters={filters}
                setFilters={setFilters}
                onClearFilters={handleClearFilters}
              />

              {/* PRODUCTS LISTING CONTAINER (Right on desktop) */}
              <div className="flex-1">
                
                {/* Result indicators / header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div>
                    <h2 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                      {filters.selectedCategory || 'Browse All Products'}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                      Showing {sortedProducts.length} premium comparison catalog entries
                    </p>
                  </div>
                  
                  {/* Mini sort description for accessibility */}
                  {filters.selectedBrands.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {filters.selectedBrands.map((brand) => (
                        <span
                          key={brand}
                          className="inline-flex items-center gap-1 rounded-full bg-indigo-50 dark:bg-indigo-950 text-[10px] font-bold text-indigo-700 dark:text-indigo-300 px-2.5 py-1 border border-indigo-200/50 dark:border-indigo-800/40"
                        >
                          <span>{brand}</span>
                          <button
                            onClick={() =>
                              setFilters((prev) => ({
                                ...prev,
                                selectedBrands: prev.selectedBrands.filter((b) => b !== brand),
                              }))
                            }
                            className="text-indigo-400 hover:text-indigo-600 focus:outline-none"
                          >
                            <CategoryIcon name="X" size={10} />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* NO RESULTS VIEW */}
                {sortedProducts.length === 0 ? (
                  <div className="text-center py-20 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/20 px-6">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 mb-4">
                      <CategoryIcon name="Search" size={24} className="stroke-2" />
                    </div>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                      No matching products found
                    </h3>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                      Try clearing some sub-filter toggles, lowering your minimum AI Score parameters, or resetting your search term query.
                    </p>
                    <button
                      onClick={handleClearFilters}
                      className="mt-6 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-4 py-2.5 transition active:scale-95 shadow-md shadow-indigo-600/15"
                    >
                      Clear All Filters
                    </button>
                  </div>
                ) : (
                  /* PRODUCT CARDS LISTING GRID */
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {sortedProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onAddToCompare={handleAddToCompare}
                        onRemoveFromCompare={handleRemoveFromCompare}
                        isInComparisonList={comparisonQueue.some((q) => q.id === product.id)}
                        comparisonQueueLength={comparisonQueue.length}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      ) : (
        /* COMPARISON TABLE VIEW SCREEN */
        <main className="flex-1">
          <ComparisonView
            products={comparisonQueue}
            onRemoveProduct={handleRemoveFromCompare}
            onClose={() => setCurrentView('home')}
          />
        </main>
      )}

      {/* FOOTER */}
      <footer className="border-t border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-900 py-10 transition-colors duration-300 print:hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-md">
              <CategoryIcon name="Shuffle" size={16} />
            </div>
            <span className="font-sans text-base font-bold text-slate-900 dark:text-white">
              Compare<span className="text-indigo-600">IQ</span>
            </span>
          </div>
          <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">
            © 2026 CompareIQ Corp. Compare Smarter, Decide Faster. Built with high-fidelity reviews and customer indicators.
          </p>
        </div>
      </footer>

      {/* FLOAT BAR FOR ACTIVE COMPASSES */}
      {comparisonQueue.length > 0 && currentView === 'home' && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-35 max-w-2xl w-[90%] bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-800 shadow-2xl rounded-2xl p-4 flex items-center justify-between gap-4 backdrop-blur-md animate-fade-in print:hidden">
          <div className="flex items-center gap-3 overflow-x-auto min-w-0 pr-2 py-1">
            {comparisonQueue.map((product) => (
              <div key={product.id} className="relative shrink-0 flex items-center">
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="h-10 w-10 rounded-lg object-cover bg-slate-50 border border-slate-100 dark:border-slate-800"
                />
                <button
                  onClick={() => handleRemoveFromCompare(product)}
                  className="absolute -top-1.5 -right-1.5 h-4 w-4 bg-slate-900 dark:bg-slate-800 text-white rounded-full flex items-center justify-center hover:bg-rose-500 focus:outline-none"
                >
                  <CategoryIcon name="X" size={10} className="stroke-2" />
                </button>
              </div>
            ))}
            
            {comparisonQueue.length < 2 && (
              <p className="text-[10px] sm:text-xs text-slate-500 font-medium whitespace-nowrap pl-2">
                Select {2 - comparisonQueue.length} more item{2 - comparisonQueue.length > 1 ? 's' : ''} to compare
              </p>
            )}
            
            {comparisonQueue.length >= 2 && (
              <p className="text-[10px] sm:text-xs text-indigo-600 dark:text-indigo-400 font-extrabold whitespace-nowrap pl-2">
                Ready to Compare Benchmark ({comparisonQueue.length}/4)
              </p>
            )}
          </div>

          <div className="flex gap-2">
            <button
               onClick={handleResetCompare}
               className="text-xs text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 px-2.5 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition"
            >
              Clear
            </button>
            <button
              onClick={handleOpenComparisons}
              disabled={comparisonQueue.length < 2}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 focus:outline-none transition active:scale-95 whitespace-nowrap ${
                comparisonQueue.length >= 2
                  ? 'bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer shadow-md'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed'
              }`}
            >
              <CategoryIcon name="Shuffle" size={14} />
              <span>Let's Compare</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
