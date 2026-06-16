import { CategoryIcon } from './Icon';
import { CATEGORIES_WITH_METADATA, products } from '../data/products';
import { FilterState } from '../types';

interface SidebarProps {
  filters: FilterState;
  setFilters: (filters: FilterState) => void;
  onClearFilters: () => void;
}

export function Sidebar({ filters, setFilters, onClearFilters }: SidebarProps) {
  // Dynamically extract unique brands for the selected category (or all categories if none)
  const availableBrands = Array.from(
    new Set(
      products
        .filter((p) => !filters.selectedCategory || p.category === filters.selectedCategory)
        .map((p) => p.brand)
    )
  ).sort();

  const handleBrandChange = (brand: string) => {
    const isSelected = filters.selectedBrands.includes(brand);
    const updatedBrands = isSelected
      ? filters.selectedBrands.filter((b) => b !== brand)
      : [...filters.selectedBrands, brand];
    setFilters({ ...filters, selectedBrands: updatedBrands });
  };

  const maxPriceAllowed = 300000;

  return (
    <aside className="w-full lg:w-64 shrink-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 lg:h-[calc(100vh-4rem)] lg:overflow-y-auto lg:sticky lg:top-16 transition-colors duration-300">
      
      {/* HEADER */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 mb-6">
        <div className="flex items-center gap-2">
          <CategoryIcon name="SlidersHorizontal" size={16} className="text-indigo-600 dark:text-indigo-400 stroke-2" />
          <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase font-mono tracking-wider">
            Filter System
          </h2>
        </div>
        <button
          onClick={onClearFilters}
          className="text-xs font-semibold text-slate-400 dark:text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          id="clear-all-filters-btn"
        >
          Reset
        </button>
      </div>

      <div className="space-y-6">
        {/* SORT BY */}
        <div>
          <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest font-mono mb-2">
            Sort Options
          </label>
          <select
            value={filters.sortBy}
            onChange={(e) => setFilters({ ...filters, sortBy: e.target.value as any })}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-800 dark:text-slate-200 focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900 focus:outline-none transition-all duration-200"
            id="sort-select"
          >
            <option value="aiScore">🤖 Highest AI Score</option>
            <option value="priceLowHigh">💵 Price: Low to High</option>
            <option value="priceHighLow">📈 Price: High to Low</option>
            <option value="mostReviewed">💬 Most Reviewed</option>
          </select>
        </div>

        {/* PRICE RANGE FILTER */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest font-mono">
              Max Price
            </span>
            <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400 font-mono">
              ₹{filters.priceRange[1].toLocaleString('en-IN')}
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={maxPriceAllowed}
            step={1000}
            value={filters.priceRange[1]}
            onChange={(e) => setFilters({ ...filters, priceRange: [filters.priceRange[0], parseInt(e.target.value)] })}
            className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer focus:outline-none"
            id="price-range-slider"
          />
          <div className="flex justify-between text-[10px] text-slate-400 dark:text-slate-500 font-mono mt-1">
            <span>₹0</span>
            <span>₹3,00,000</span>
          </div>
        </div>

        {/* MINIMUM AI SCORE FILTER */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest font-mono">
              Min AI Score
            </span>
            <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400 font-mono">
              {filters.minAIScore}+
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={filters.minAIScore}
            onChange={(e) => setFilters({ ...filters, minAIScore: parseInt(e.target.value) })}
            className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer focus:outline-none"
            id="ai-score-range-slider"
          />
          <div className="flex justify-between text-[10px] text-slate-400 dark:text-slate-500 font-mono mt-1">
            <span>0</span>
            <span>100</span>
          </div>
        </div>

        {/* BRANDS MULTI-SELECT */}
        <div>
          <span className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest font-mono mb-2.5">
            Key Brands
          </span>
          {availableBrands.length === 0 ? (
            <span className="text-xs text-slate-400 dark:text-slate-500">
              No brands in ecosystem
            </span>
          ) : (
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {availableBrands.map((brand) => {
                const isChecked = filters.selectedBrands.includes(brand);
                return (
                  <label
                    key={brand}
                    className="flex items-center gap-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleBrandChange(brand)}
                      className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 h-4.5 w-4.5 cursor-pointer dark:bg-slate-950 dark:border-slate-800"
                    />
                    <span className="group-hover:text-indigo-600 transition-colors">
                      {brand}
                    </span>
                  </label>
                );
              })}
            </div>
          )}
        </div>

        {/* INFO CARD */}
        <div className="rounded-xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100/40 dark:border-indigo-900/40 p-4">
          <div className="flex gap-2.5">
            <CategoryIcon name="Info" size={16} className="text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
            <div className="text-xs">
              <h4 className="font-bold text-indigo-900 dark:text-indigo-300 mb-1 leading-none">
                AI Score Metric
              </h4>
              <p className="text-slate-500 dark:text-slate-400 leading-normal">
                Determined by 35% user stars rating, 15% total volume, 25% review text sentiment, 15% price-feature value, and 10% experts score.
              </p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
