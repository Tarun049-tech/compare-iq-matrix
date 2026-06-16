import { Product } from '../types';

export function calculateAIScore(product: Product): number {
  const ratingScore = (product.rating / 5) * 100 * 0.35;
  const volumeScore = Math.min(product.reviewCount / 10000, 1) * 100 * 0.15;
  const sentimentScore = product.sentimentScore * 0.25;
  
  // Custom smart normalization for value score based on category (scaled for Indian Rupee range)
  // Since high ticket items like Automobiles or DSLR cameras would otherwise yield 0
  let costFactor = 1000;
  if (product.price > 40000) {
    costFactor = 4000;
  }
  if (product.price > 150000) {
    costFactor = 16000;
  }
  const valueScore = Math.max(0, 100 - (product.price / costFactor)) * 0.15;
  
  const expertScore = product.expertScore * 0.10;
  return Math.max(0, Math.min(100, Math.round(ratingScore + volumeScore + sentimentScore + valueScore + expertScore)));
}

export function getAIScoreBadge(score: number) {
  if (score >= 80) {
    return {
      label: 'Excellent',
      color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20 fill-emerald-500',
      stroke: '#10B981',
      bgClass: 'stroke-emerald-200 dark:stroke-emerald-900/40',
      quote: 'Outstanding product with exceptional reviews and top-tier value for money.'
    };
  } else if (score >= 60) {
    return {
      label: 'Good',
      color: 'text-amber-500 bg-amber-500/10 border-amber-500/20 fill-amber-500',
      stroke: '#F59E0B',
      bgClass: 'stroke-amber-200 dark:stroke-amber-900/40',
      quote: 'Highly solid pick with favorable user sentiment and balanced pricing.'
    };
  } else if (score >= 40) {
    return {
      label: 'Average',
      color: 'text-orange-500 bg-orange-500/10 border-orange-500/20 fill-orange-500',
      stroke: '#F97316',
      bgClass: 'stroke-orange-200 dark:stroke-orange-900/40',
      quote: 'Average daily performance. Satisfies baseline requirements for most users.'
    };
  } else {
    return {
      label: 'Poor',
      color: 'text-rose-500 bg-rose-500/10 border-rose-500/20 fill-rose-500',
      stroke: '#EF4444',
      bgClass: 'stroke-rose-200 dark:stroke-rose-900/40',
      quote: 'Poor overall value or sentiment. We recommend exploring higher tier alternatives.'
    };
  }
}

export function getAIScoreVerdict(product: Product, score: number): string {
  if (score >= 90) {
    return `Masterpiece. ${product.brand} offers exceptional performance and value.`;
  } else if (score >= 80) {
    return `Highly recommended. Outstanding reviews with top-tier premium hardware capabilities.`;
  } else if (score >= 70) {
    return `Great value. Favorable reviews and solid day-to-day workhorse characteristics.`;
  } else if (score >= 60) {
    return `Plausible choice. Safe standard option but has minor spec compromises.`;
  } else {
    return `Passable, but check the list of cons and customer reviews carefully first.`;
  }
}
