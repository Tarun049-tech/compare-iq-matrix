import { CategoryIcon } from './Icon';
import { Product } from '../types';
import { calculateAIScore, getAIScoreBadge } from '../utils/ai';

interface ProductCardProps {
  product: Product;
  onAddToCompare: (product: Product) => void;
  onRemoveFromCompare: (product: Product) => void;
  isInComparisonList: boolean;
  comparisonQueueLength: number;
  key?: any;
}

export function ProductCard({
  product,
  onAddToCompare,
  onRemoveFromCompare,
  isInComparisonList,
  comparisonQueueLength,
}: ProductCardProps) {
  const aiScore = calculateAIScore(product);
  const badgeConfig = getAIScoreBadge(aiScore);

  // SVG parameters for score ring
  const radius = 16;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (aiScore / 100) * circumference;

  const handleCompareClick = () => {
    if (isInComparisonList) {
      onRemoveFromCompare(product);
    } else {
      onAddToCompare(product);
    }
  };

  return (
    <div
      className={`group relative rounded-2xl border bg-white dark:bg-slate-900 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden ${
        isInComparisonList
          ? 'border-indigo-500 ring-2 ring-indigo-500/15'
          : 'border-slate-200 dark:border-slate-800'
      }`}
      id={`product-card-${product.id}`}
    >
      
      {/* CARD TOP WORKSHOP */}
      <div className="p-4 flex-1">
        
        {/* IMAGE FRAME WITH HOVER ZOOM */}
        <div className="relative aspect-square w-full rounded-xl bg-slate-50 dark:bg-slate-950 overflow-hidden mb-3 border border-slate-100 dark:border-slate-850/60">
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          
          {/* CATEGORY OVERLAY BADGE */}
          <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-slate-900/70 backdrop-blur-xs px-2.5 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider font-mono">
            {product.brand}
          </span>

          {/* FLOATING ACTION: FAST COMPARATIVE TOGGLE */}
          <button
            onClick={handleCompareClick}
            disabled={!isInComparisonList && comparisonQueueLength >= 4}
            className={`absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-full shadow-md focus:outline-none transition-all active:scale-95 ${
              isInComparisonList
                ? 'bg-indigo-600 text-white hover:bg-indigo-500'
                : comparisonQueueLength >= 4
                ? 'bg-slate-100/80 text-slate-400 dark:bg-slate-800/80 cursor-not-allowed'
                : 'bg-white/90 text-slate-700 hover:bg-white hover:text-indigo-600 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:text-indigo-400'
            }`}
            title={isInComparisonList ? "Remove from comparison" : "Add to comparison"}
          >
            <CategoryIcon name={isInComparisonList ? "X" : "Shuffle"} size={14} className="stroke-2" />
          </button>
        </div>

        {/* METRICS ROW (STARS + AI SCORE MINI CIRCLE) */}
        <div className="flex items-center justify-between mb-2">
          {/* Average Rating stars */}
          <div className="flex items-center gap-1">
            <CategoryIcon name="Star" size={14} className="text-amber-400 fill-amber-400 stroke-1" />
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200 font-mono">
              {product.rating}
            </span>
            <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">
              ({product.reviewCount >= 1000 ? `${(product.reviewCount / 1000).toFixed(1)}k` : product.reviewCount})
            </span>
          </div>

          {/* AI SCORE INTEGRATION (CIRCULAR CAP) */}
          <div className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-950 px-2 py-0.5 rounded-lg border border-slate-100 dark:border-slate-850">
            <div className="relative flex h-6 w-6 items-center justify-center">
              <svg className="h-6 w-6 transform -rotate-90">
                <circle
                  cx="12"
                  cy="12"
                  r={radius}
                  className="fill-none stroke-current"
                  style={{ strokeWidth: '2.5px' }}
                />
                <circle
                  cx="12"
                  cy="12"
                  r={radius}
                  className={`fill-none ${badgeConfig.bgClass}`}
                  style={{ strokeWidth: '2.5px' }}
                />
                <circle
                  cx="12"
                  cy="12"
                  r={radius}
                  className="fill-none transition-all duration-500"
                  style={{
                    stroke: badgeConfig.stroke,
                    strokeDasharray: circumference,
                    strokeDashoffset: strokeDashoffset,
                    strokeWidth: '2.5px',
                    strokeLinecap: 'round'
                  }}
                />
              </svg>
              <span className="absolute text-[8px] font-extrabold font-mono text-slate-900 dark:text-white leading-none">
                {aiScore}
              </span>
            </div>
            <div className="flex flex-col select-none">
              <span className="text-[7px] font-extrabold tracking-widest leading-none font-mono text-slate-400 dark:text-slate-500 uppercase">
                AI Score
              </span>
              <span className={`text-[9px] font-bold leading-none ${badgeConfig.color}`}>
                {badgeConfig.label}
              </span>
            </div>
          </div>
        </div>

        {/* TITLE */}
        <h3 className="font-sans text-sm font-bold text-slate-900 dark:text-white leading-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
          {product.name}
        </h3>
        
        {/* SUBTITLE SPECIFICATIONS SNAPSHOT (First 2 specs) */}
        <div className="mt-2 space-y-1">
          {Object.entries(product.specs).slice(0, 2).map(([key, val]) => (
            <div key={key} className="flex justify-between items-center text-[10px] text-slate-500 dark:text-slate-400 border-b border-dashed border-slate-100 dark:border-slate-850 py-0.5">
              <span className="font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide truncate max-w-[70px]">{key}</span>
              <span className="font-mono text-right truncate pl-2 max-w-[120px]">{val}</span>
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER ACTION UNIT */}
      <div className="p-4 pt-0 border-t border-slate-100 dark:border-slate-850 mt-2 flex items-center justify-between">
        <span className="font-mono text-base font-extrabold text-slate-900 dark:text-slate-100">
          ₹{product.price ? product.price.toLocaleString('en-IN') : 'N/A'}
        </span>

        {/* COMPARE / DISMISS ACTION */}
        <button
          onClick={handleCompareClick}
          disabled={!isInComparisonList && comparisonQueueLength >= 4}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 focus:outline-none transition-all active:scale-95 ${
            isInComparisonList
              ? 'bg-rose-50 border border-rose-200/50 text-rose-600 hover:bg-rose-600 hover:text-white dark:bg-rose-950/30 dark:border-rose-900/30 dark:text-rose-400'
              : comparisonQueueLength >= 4
              ? 'bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500 cursor-not-allowed'
              : 'bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer shadow-md shadow-indigo-600/5 hover:-translate-y-0.5'
          }`}
          id={`product-compare-toggle-${product.id}`}
        >
          {isInComparisonList ? (
            <>
              <CategoryIcon name="X" size={12} className="stroke-2" />
              <span>Remove</span>
            </>
          ) : (
            <>
              <CategoryIcon name="Plus" size={12} className="stroke-2" />
              <span>Add to Compare</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
