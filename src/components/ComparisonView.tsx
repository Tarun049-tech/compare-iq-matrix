import { useState } from 'react';
import { CategoryIcon } from './Icon';
import { Product } from '../types';
import { calculateAIScore, getAIScoreBadge, getAIScoreVerdict } from '../utils/ai';

interface ComparisonViewProps {
  products: Product[];
  onRemoveProduct: (product: Product) => void;
  onClose: () => void;
}

export function ComparisonView({ products, onRemoveProduct, onClose }: ComparisonViewProps) {
  const [hiddenRows, setHiddenRows] = useState<string[]>([]);
  const [toastMessage, setToastMessage] = useState<string>('');
  
  // Calculate AI scores for each product
  const productScores = products.map(p => ({
    product: p,
    score: calculateAIScore(p)
  }));

  // Identify the overall winner based on highest AI score (or rating as fallback)
  const sortedByScore = [...productScores].sort((a, b) => b.score - a.score);
  const recommendedProduct = sortedByScore[0]?.product;
  const recommendedScore = sortedByScore[0]?.score;

  // Row Win Identification
  const lowestPrice = Math.min(...products.map(p => p.price));
  const highestRating = Math.max(...products.map(p => p.rating));
  const highestAIScore = Math.max(...productScores.map(ps => ps.score));
  const highestSentiment = Math.max(...products.map(p => p.sentimentScore));
  const highestExpertScore = Math.max(...products.map(p => p.expertScore));

  const toggleRow = (rowKey: string) => {
    if (hiddenRows.includes(rowKey)) {
      setHiddenRows(hiddenRows.filter(r => r !== rowKey));
    } else {
      setHiddenRows([...hiddenRows, rowKey]);
    }
  };

  // Get collective unique spec keys among all loaded products to draw side-by-side rows
  const allSpecKeys = Array.from(
    new Set(products.flatMap(p => Object.keys(p.specs)))
  );

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // Export as PDF triggers the window print context
  const handleExportPDF = () => {
    window.print();
    showToast('Sent comparison sheet to printer / PDF exporter!');
  };

  // Copy Link captures comparison query parameters or direct state reference
  const handleCopyLink = () => {
    const ids = products.map(p => p.id).join(',');
    const shareUrl = `${window.location.origin}?compare=${ids}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      showToast('Copied shareable comparison link to clipboard!');
    }).catch(() => {
      showToast('Failed to copy link. Please manually copy the URL bar.');
    });
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'CompareIQ Product Benchmarks',
        text: `Check out this comparison: ${products.map(p => p.name).join(' vs ')}`,
        url: window.location.href,
      }).then(() => {
        showToast('Shared successfully!');
      }).catch(() => {
        handleCopyLink();
      });
    } else {
      handleCopyLink();
    }
  };

  // Calculate synthetic review breakdowns (5 star to 1 star) for a product rating
  const getReviewBreakdown = (rating: number) => {
    // Math to model realistic bell curves for high vs. low ratings
    const base5 = Math.min(100, Math.max(0, Math.round((rating / 5) * 80)));
    const base4 = Math.min(100 - base5, Math.round((5 - rating) * 35));
    const base3 = Math.min(100 - base5 - base4, Math.round((5 - rating) * 15));
    const base2 = Math.min(100 - base5 - base4 - base3, Math.round((5 - rating) * 8));
    const base1 = Math.max(0, 100 - base5 - base4 - base3 - base2);
    
    return [
      { stars: 5, pct: base5 },
      { stars: 4, pct: base4 },
      { stars: 3, pct: base3 },
      { stars: 2, pct: base2 },
      { stars: 1, pct: base1 },
    ];
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 transition-colors duration-300 print:bg-white print:p-0">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 rounded-2xl bg-slate-900 border border-slate-800 text-white px-5 py-3 shadow-2xl flex items-center gap-2.5 animate-bounce font-sans text-sm">
          <CategoryIcon name="Sparkles" size={16} className="text-emerald-400 stroke-2 animate-pulse-ring" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* TOP META BAR */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 border-b border-slate-200 dark:border-slate-800 pb-5 print:hidden">
        <button
          onClick={onClose}
          className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 focus:outline-none"
          id="back-to-browse-btn"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800">
            <CategoryIcon name="X" size={14} className="stroke-2" />
          </div>
          <span>Exit Comparison Screen</span>
        </button>

        {/* SHARE ACTIONS */}
        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={handleCopyLink}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-800 transition shadow-xs focus:outline-none"
            id="copy-link-btn"
          >
            <CategoryIcon name="Copy" size={14} className="stroke-2" />
            <span>Copy Link</span>
          </button>
          
          <button
            onClick={handleShare}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-800 transition shadow-xs focus:outline-none"
            id="share-btn"
          >
            <CategoryIcon name="Share2" size={14} className="stroke-2" />
            <span>Share</span>
          </button>

          <button
            onClick={handleExportPDF}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 text-xs font-bold transition shadow-md shadow-indigo-600/10 focus:outline-none"
            id="export-pdf-btn"
          >
            <CategoryIcon name="Download" size={14} className="stroke-2" />
            <span>Export PDF</span>
          </button>
        </div>
      </div>

      {/* 🏆 BANNER: VERDICT RECOMMENDATION */}
      {recommendedProduct && (
        <div className="mb-8 rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 p-5 shadow-xs relative overflow-hidden print:border print:bg-slate-50 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/40 rounded-xl flex items-center justify-center text-2xl shrink-0 shadow-sm leading-none">
              🏆
            </div>
            <div>
              <h2 className="font-bold text-emerald-950 dark:text-emerald-300 uppercase text-xs tracking-widest font-mono">
                CompareIQ Recommends
              </h2>
              <p className="text-emerald-900 dark:text-emerald-100 text-lg font-bold mt-1 leading-snug">
                {recommendedProduct.name} <span className="text-sm font-normal text-emerald-700/90 dark:text-emerald-400/80"> — Best overall value based on selected parameters ({recommendedScore}/100)</span>
              </p>
              <p className="text-xs text-emerald-800/80 dark:text-emerald-400/70 mt-1.5 leading-relaxed max-w-2xl">
                Calculated dynamically using multi-factor user review scores, brand confidence values, price-competitiveness indices, and direct positive sentiment tags.
              </p>
            </div>
          </div>
          
          {recommendedProduct.buyUrl && (
            <a
              href={recommendedProduct.buyUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full md:w-auto text-center inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-700 dark:hover:bg-emerald-600 text-white px-5 py-3 font-semibold shadow-xs active:scale-95 transition-all focus:outline-none print:hidden text-sm shrink-0"
            >
              <span>Buy Now</span>
              <CategoryIcon name="ArrowUpRight" size={16} className="stroke-2" />
            </a>
          )}
        </div>
      )}

      {/* CORE SPEC COMPARISON SECTION */}
      <div className="overflow-x-auto rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl print:border-none print:shadow-none">
        <table className="w-full table-fixed min-w-[640px] border-collapse relative">
          
          {/* STICKY COLUMN HEADER */}
          <thead className="sticky top-0 z-20 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-850">
            <tr>
              {/* First spacer column index */}
              <th className="w-1/5 min-w-[150px] p-5 text-left text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest font-mono">
                Parameters
              </th>
              {products.map((product) => (
                <th
                  key={product.id}
                  className="w-1/4 p-5 text-left relative group border-l border-slate-100 dark:border-slate-850"
                >
                  <div className="flex flex-col gap-2">
                    {/* Tiny category tags */}
                    <span className="text-[9px] font-extrabold tracking-widest font-mono text-slate-400 uppercase">
                      {product.brand}
                    </span>
                    {/* Header product layout */}
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-extrabold text-slate-900 dark:text-white font-sans line-clamp-2 leading-tight">
                        {product.name}
                      </h4>
                      {/* Delete chip */}
                      {products.length > 2 && (
                        <button
                          onClick={() => onRemoveProduct(product)}
                          className="h-6 w-6 text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 flex items-center justify-center rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/20 shadow-xs focus:outline-none transition print:hidden"
                          title="Remove product"
                        >
                          <CategoryIcon name="Trash2" size={13} className="stroke-2" />
                        </button>
                      )}
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          {/* TABLE BODY ROWS */}
          <tbody className="divide-y divide-slate-100 dark:divide-slate-850">
            
            {/* ROW 1: PREVIEW THUMBNAIL */}
            <tr className="bg-slate-50/10 dark:bg-slate-950/10">
              <td className="p-4 text-xs font-bold text-slate-400 dark:text-slate-500 font-mono uppercase tracking-wide">
                Preview Item
              </td>
              {products.map((product) => (
                <td key={product.id} className="p-5 border-l border-slate-100 dark:border-slate-850">
                  <div className="aspect-video w-full rounded-2xl bg-slate-100 dark:bg-slate-950 overflow-hidden border border-slate-200/50 dark:border-slate-800">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </td>
              ))}
            </tr>

            {/* ROW 2: PRICE ROW */}
            <tr>
              <td className="p-4 text-xs font-bold text-slate-400 dark:text-slate-500 font-mono uppercase tracking-wide">
                Purchase Price
              </td>
              {products.map((product) => {
                const isPriceWinner = product.price === lowestPrice;
                return (
                  <td
                    key={product.id}
                    className={`p-5 transition-colors duration-200 border-l border-slate-100 dark:border-slate-850 ${
                      isPriceWinner ? 'bg-emerald-500/5' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-base font-extrabold text-slate-900 dark:text-white">
                        ₹{product.price ? product.price.toLocaleString('en-IN') : 'N/A'}
                      </span>
                      {isPriceWinner && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400 px-2 py-0.5 text-[9px] font-extrabold tracking-wide font-mono uppercase border border-emerald-500/20">
                          <CategoryIcon name="Check" size={10} className="stroke-2" />
                          <span>Best Deal</span>
                        </span>
                      )}
                    </div>
                  </td>
                );
              })}
            </tr>

            {/* ROW 2.5: MULTI-STORE PRICE OPTIONS MATRIX */}
            <tr className="bg-slate-50/40 dark:bg-slate-950/35">
              <td className="p-4 text-xs font-bold text-slate-400 dark:text-slate-500 font-mono uppercase tracking-wide">
                Price across Stores
              </td>
              {products.map((product) => {
                const options = product.extraPrices || [
                  { store: "Amazon.in", price: Math.round(product.price * 0.98) },
                  { store: "Flipkart", price: Math.round(product.price * 1.0) },
                  { store: "Reliance Digital", price: Math.round(product.price * 1.03) },
                  { store: "Croma Store", price: Math.round(product.price * 1.02) }
                ];
                return (
                  <td key={product.id} className="p-4 border-l border-slate-100 dark:border-slate-850 text-xs">
                    <div className="space-y-1.5">
                      {options.map((opt, oIdx) => (
                        <div key={oIdx} className="flex items-center justify-between bg-white dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800/40 p-2 rounded-xl font-medium">
                          <span className="text-[10px] text-slate-500 font-medium">{opt.store}</span>
                          <span className="font-mono text-[11px] font-extrabold text-slate-900 dark:text-white">
                            ₹{opt.price.toLocaleString('en-IN')}
                          </span>
                        </div>
                      ))}
                    </div>
                  </td>
                );
              })}
            </tr>

            {/* ROW 3: AI SCORE METRICS */}
            <tr className="bg-indigo-50/5 dark:bg-indigo-950/5">
              <td className="p-4 text-xs font-bold text-slate-400 dark:text-slate-500 font-mono uppercase tracking-wide">
                🤖 CompareIQ Score
              </td>
              {productScores.map(({ product, score }) => {
                const isAIScoreWinner = score === highestAIScore;
                const badge = getAIScoreBadge(score);
                const radius = 24;
                const circumference = 2 * Math.PI * radius;
                const strokeDashoffset = circumference - (score / 100) * circumference;

                return (
                  <td
                    key={product.id}
                    className={`p-5 border-l border-slate-100 dark:border-slate-850 ${
                      isAIScoreWinner ? 'bg-indigo-500/4' : ''
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      {/* Interactive ring layout */}
                      <div className="relative flex h-14 w-14 items-center justify-center shrink-0">
                        <svg className="h-14 w-14 transform -rotate-90">
                          <circle
                            cx="28"
                            cy="28"
                            r={radius}
                            className="fill-none stroke-current"
                            style={{ strokeWidth: '4.5px' }}
                          />
                          <circle
                            cx="28"
                            cy="28"
                            r={radius}
                            className={`fill-none ${badge.bgClass}`}
                            style={{ strokeWidth: '4.5px' }}
                          />
                          <circle
                            cx="28"
                            cy="28"
                            r={radius}
                            className="fill-none transition-all duration-700"
                            style={{
                              stroke: badge.stroke,
                              strokeDasharray: circumference,
                              strokeDashoffset: strokeDashoffset,
                              strokeWidth: '4.5px',
                              strokeLinecap: 'round'
                            }}
                          />
                        </svg>
                        <span className="absolute text-sm font-extrabold font-mono text-slate-900 dark:text-white leading-none">
                          {score}
                        </span>
                      </div>
                      
                      <div className="flex flex-col gap-0.5 justify-center">
                        <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-extrabold w-max border ${badge.color}`}>
                          <span>{badge.label}</span>
                        </span>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 font-sans tracking-tight mt-0.5 leading-snug">
                          {getAIScoreVerdict(product, score)}
                        </p>
                      </div>
                    </div>
                  </td>
                );
              })}
            </tr>

            {/* ROW 4: AVERAGE USER RATING */}
            <tr>
              <td className="p-4 text-xs font-bold text-slate-400 dark:text-slate-500 font-mono uppercase tracking-wide">
                Average User Stars
              </td>
              {products.map((product) => {
                const isStarsWinner = product.rating === highestRating;
                return (
                  <td
                    key={product.id}
                    className={`p-5 border-l border-slate-100 dark:border-slate-850 ${
                      isStarsWinner ? 'bg-emerald-500/5' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <CategoryIcon name="Star" size={16} className="text-amber-400 fill-amber-400 stroke-1" />
                        <span className="font-mono text-sm font-extrabold text-slate-900 dark:text-white">
                          {product.rating} / 5.0
                        </span>
                        <span className="text-xs text-slate-400 dark:text-slate-500 font-mono">
                          ({product.reviewCount.toLocaleString()} reviews)
                        </span>
                      </div>
                      {isStarsWinner && (
                        <span className="inline-flex rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-[9px] font-bold text-emerald-600 dark:text-emerald-400 px-2 py-0.5 tracking-wider uppercase border border-emerald-500/10">
                          Top Rated
                        </span>
                      )}
                    </div>
                  </td>
                );
              })}
            </tr>

            {/* ROW 5: EXPERT BENCHMARKS */}
            <tr>
              <td className="p-4 text-xs font-bold text-slate-400 dark:text-slate-500 font-mono uppercase tracking-wide">
                Expert Metrics
              </td>
              {products.map((product) => {
                const isExpertWinner = product.expertScore === highestExpertScore;
                return (
                  <td
                    key={product.id}
                    className={`p-5 border-l border-slate-100 dark:border-slate-850 ${
                      isExpertWinner ? 'bg-emerald-500/5' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <CategoryIcon name="Sparkles" size={14} className="text-indigo-600 dark:text-indigo-400 stroke-2" />
                        <span className="font-mono text-sm font-bold text-slate-900 dark:text-white">
                          {product.expertScore} / 100
                        </span>
                      </div>
                      {isExpertWinner && (
                        <span className="text-[9px] font-bold text-slate-500 dark:text-slate-400 tracking-wide font-mono uppercase bg-slate-50 dark:bg-slate-850 px-2 py-0.5 rounded border border-slate-200/50 dark:border-slate-800">
                          Class Leader
                        </span>
                      )}
                    </div>
                  </td>
                );
              })}
            </tr>

            {/* ROW 6: REVIEW SENTIMENT PROGRESS */}
            <tr>
              <td className="p-4 text-xs font-bold text-slate-400 dark:text-slate-500 font-mono uppercase tracking-wide">
                Satisfaction Index
              </td>
              {products.map((product) => {
                const isSentimentWinner = product.sentimentScore === highestSentiment;
                return (
                  <td
                    key={product.id}
                    className={`p-5 border-l border-slate-100 dark:border-slate-850 ${
                      isSentimentWinner ? 'bg-emerald-500/5' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1.5 text-xs">
                        <span className="font-semibold text-slate-500 dark:text-slate-400">
                          Positive Sentiment
                        </span>
                        <span className="font-mono font-extrabold text-emerald-600 dark:text-emerald-400">
                          {product.sentimentScore}%
                        </span>
                      </div>
                      
                      {/* Horizontal sentiment ratio bar */}
                      <div className="w-full h-2 bg-slate-100 dark:bg-slate-850 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-emerald-500 rounded-full transition-all duration-750"
                          style={{ width: `${product.sentimentScore}%` }}
                        />
                      </div>
                    </div>
                  </td>
                );
              })}
            </tr>

            {/* SPECS TOGGLE ROW SEPARATOR HEADER */}
            <tr className="bg-slate-100 dark:bg-slate-950/60">
              <td colSpan={products.length + 1} className="px-5 py-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold tracking-widest font-mono text-slate-500 uppercase flex items-center gap-1.5">
                    <CategoryIcon name="SlidersHorizontal" size={14} className="stroke-2" />
                    <span>Technical Spec Details & Features</span>
                  </span>
                  <button
                    onClick={() => toggleRow('technical_specs')}
                    className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline font-semibold flex items-center gap-1 focus:outline-none"
                  >
                    <span>{hiddenRows.includes('technical_specs') ? 'Show Specs' : 'Hide Specs'}</span>
                  </button>
                </div>
              </td>
            </tr>

            {/* DYNAMIC SPECS ROWS */}
            {!hiddenRows.includes('technical_specs') && allSpecKeys.map((key) => (
              <tr key={key} className="hover:bg-slate-50/20 dark:hover:bg-slate-850/10">
                <td className="p-4 text-xs font-semibold text-slate-500 dark:text-slate-400 font-sans tracking-wide capitalize truncate max-w-[150px]">
                  {key}
                </td>
                {products.map((product) => (
                  <td
                    key={product.id}
                    className="p-4 border-l border-slate-100 dark:border-slate-850 text-sm font-medium text-slate-800 dark:text-slate-200 font-mono"
                  >
                    {product.specs[key] || <span className="text-slate-400 font-sans text-xs">Not Specified</span>}
                  </td>
                ))}
              </tr>
            ))}

            {/* SUMMARY SEPARATOR: PROS & CONS */}
            <tr className="bg-slate-100 dark:bg-slate-950/60">
              <td colSpan={products.length + 1} className="px-5 py-3.5">
                <span className="text-[11px] font-extrabold tracking-widest font-mono text-slate-500 uppercase flex items-center gap-1.5">
                  <CategoryIcon name="CheckCircle2" size={14} className="stroke-2 text-emerald-500" />
                  <span>Pros & Cons Comparison</span>
                </span>
              </td>
            </tr>

            {/* PROS ROW */}
            <tr className="align-top">
              <td className="p-4 text-xs font-bold text-slate-400 dark:text-slate-500 font-mono uppercase tracking-wide">
                🔥 KEY PROS
              </td>
              {products.map((product) => (
                <td key={product.id} className="p-5 border-l border-slate-100 dark:border-slate-850">
                  <ul className="space-y-2 text-[12px] font-medium text-slate-700 dark:text-slate-350 font-sans">
                    {product.pros.map((pro, index) => (
                      <li key={index} className="flex gap-2">
                        <CategoryIcon name="Check" size={14} className="text-emerald-500 shrink-0 mt-0.5 stroke-3" />
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>

            {/* CONS ROW */}
            <tr className="align-top">
              <td className="p-4 text-xs font-bold text-slate-400 dark:text-slate-500 font-mono uppercase tracking-wide">
                ⚠️ KEY CONS
              </td>
              {products.map((product) => (
                <td key={product.id} className="p-5 border-l border-slate-100 dark:border-slate-850">
                  <ul className="space-y-2 text-[12px] font-medium text-slate-700 dark:text-slate-350 font-sans">
                    {product.cons.map((con, index) => (
                      <li key={index} className="flex gap-2">
                        <CategoryIcon name="X" size={14} className="text-rose-500 shrink-0 mt-1 stroke-3" />
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>

            {/* ACTIONS FOOTER LINK SESSIONS */}
            <tr className="print:hidden">
              <td className="p-4 text-xs font-bold text-slate-400 dark:text-slate-500 font-mono uppercase tracking-wide">
                Buy Connections
              </td>
              {products.map((product) => (
                <td key={product.id} className="p-5 border-l border-slate-100 dark:border-slate-850">
                  {product.buyUrl ? (
                    <a
                      href={product.buyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full text-center inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2.5 px-4 text-xs shadow-sm active:scale-95 transition-all focus:outline-none"
                    >
                      <span>Purchase Product</span>
                      <CategoryIcon name="ArrowUpRight" size={12} className="stroke-2" />
                    </a>
                  ) : (
                    <span className="text-xs text-slate-400 dark:text-slate-500">Not Available</span>
                  )}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* REVIEWS & DETAILED DEEPDIVE SECTION */}
      <div className="mt-12 space-y-6 print:break-before-page">
        <h3 className="font-sans text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <CategoryIcon name="Headphones" size={20} className="text-indigo-600 dark:text-indigo-400 stroke-2" />
          <span>Real User Feedback Breakdown ({products.length} Products)</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => {
            const reviews = product.reviews;
            const starGraph = getReviewBreakdown(product.rating);
            
            return (
              <div
                key={product.id}
                className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-md flex flex-col justify-between"
              >
                <div>
                  {/* Product small reference */}
                  <div className="flex items-center gap-3 mb-4 pb-4 border-b border-slate-100 dark:border-slate-850">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="h-10 w-10 rounded-lg object-cover bg-slate-50 border border-slate-200/50 dark:border-slate-800"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest font-mono">
                        {product.brand}
                      </h4>
                      <h3 className="text-sm font-extrabold text-slate-900 dark:text-white leading-tight">
                        {product.name}
                      </h3>
                    </div>
                  </div>

                  {/* Rating distribution bar-breakdowns */}
                  <div className="space-y-1.5 mb-6">
                    <span className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest font-mono mb-2">
                      Review Breakdown Graph
                    </span>
                    {starGraph.map((row) => (
                      <div key={row.stars} className="flex items-center gap-2.5">
                        <span className="w-8 font-mono text-[10px] font-bold text-slate-500 text-right">
                          {row.stars} ★
                        </span>
                        
                        {/* Custom robust responsive progress bars */}
                        <div className="flex-1 h-2 bg-slate-100 dark:bg-slate-850 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-amber-400 rounded-full"
                            style={{ width: `${row.pct}%` }}
                          />
                        </div>

                        <span className="w-8 font-mono text-[10px] font-bold text-slate-400 text-left">
                          {row.pct}%
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Comments Deep section */}
                  <div className="space-y-4">
                    <span className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest font-mono">
                      Pinned Verified Reviews ({reviews.length})
                    </span>
                    {reviews.slice(0, 3).map((rev, revIdx) => (
                      <div
                        key={revIdx}
                        className={`rounded-2xl p-4 border text-xs text-slate-600 dark:text-slate-350 ${
                          revIdx === 0
                            ? 'bg-slate-50 dark:bg-slate-850/40 border-indigo-500/20 dark:border-indigo-500/10'
                            : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-850'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="font-extrabold text-slate-900 dark:text-white font-sans">
                              {rev.user}
                            </span>
                            <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">
                              {rev.date}
                            </span>
                          </div>
                          
                          {/* Sentiment Tag Badge */}
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[8px] font-extrabold tracking-wider uppercase border ${
                              rev.sentiment === 'Positive'
                                ? 'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400 border-emerald-500/20'
                                : rev.sentiment === 'Neutral'
                                ? 'bg-amber-500/10 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400 border-amber-500/20'
                                : 'bg-rose-500/10 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400 border-rose-500/20'
                            }`}
                          >
                            {rev.sentiment}
                          </span>
                        </div>

                        {/* Star mini count */}
                        <div className="flex gap-0.5 mb-1.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <CategoryIcon
                              key={i}
                              name="Star"
                              size={10}
                              className={i < rev.rating ? 'text-amber-400 fill-amber-400 stroke-0' : 'text-slate-200 dark:text-slate-800'}
                            />
                          ))}
                        </div>

                        <p className="leading-normal relative">
                          {revIdx === 0 && (
                            <span className="absolute -top-1 -left-1.5 font-serif text-slate-300 dark:text-slate-700 text-lg">
                              “
                            </span>
                          )}
                          <span>{rev.text}</span>
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
